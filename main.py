from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse, HTMLResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import os
import tempfile
import asyncio
import shutil
from typing import Optional, List
import json
from datetime import datetime

# Import the existing components
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from document_processor import DocumentProcessor
from qa_handler import QAHandler

app = FastAPI(title="RAG Document QA System API", version="1.0.0")

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"]
)

# Global variables to store processor and QA handler (similar to Streamlit session state)
document_processor = DocumentProcessor()
qa_handler = None
document_processed = False

# Directory to store uploaded documents
UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "uploaded_documents")
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Store document metadata
DOCUMENTS_FILE = os.path.join(UPLOAD_DIR, "documents.json")

def load_documents():
    if os.path.exists(DOCUMENTS_FILE):
        with open(DOCUMENTS_FILE, 'r') as f:
            return json.load(f)
    return []

def save_documents(documents):
    with open(DOCUMENTS_FILE, 'w') as f:
        json.dump(documents, f, indent=2)

# API Routes
class Question(BaseModel):
    text: str

class ProcessResponse(BaseModel):
    message: str
    num_chunks: int

class QARequest(BaseModel):
    question: str

class QAResponse(BaseModel):
    answer: str
    source_documents: Optional[list]

class DocumentInfo(BaseModel):
    id: str
    name: str
    type: str
    size: int
    upload_date: str
    chunks: int = 0
    status: str = "uploaded"

@app.get("/api/")
async def root():
    return {"message": "RAG Document QA System API"}

@app.get("/api/documents/", response_model=List[DocumentInfo])
async def list_documents():
    documents = load_documents()
    return documents

@app.post("/api/process-document/", response_model=ProcessResponse)
async def process_document(file: UploadFile = File(...)):
    global document_processor, qa_handler, document_processed
    
    # Create a temporary file to save the uploaded file
    try:
        # Create temp file with appropriate extension
        file_extension = os.path.splitext(file.filename)[1]
        with tempfile.NamedTemporaryFile(delete=False, suffix=file_extension) as tmp_file:
            tmp_file_path = tmp_file.name
        
        # Save uploaded file to temp location
        with open(tmp_file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Save file to permanent location
        file_id = datetime.now().strftime("%Y%m%d%H%M%S")
        permanent_file_path = os.path.join(UPLOAD_DIR, f"{file_id}_{file.filename}")
        shutil.move(tmp_file_path, permanent_file_path)
        
        # Update document metadata
        documents = load_documents()
        new_document = {
            "id": file_id,
            "name": file.filename,
            "type": file_extension.upper()[1:] if file_extension else "Unknown",
            "size": os.path.getsize(permanent_file_path),
            "upload_date": datetime.now().isoformat(),
            "status": "processing"
        }
        documents.append(new_document)
        save_documents(documents)
        
        # Process the document asynchronously
        try:
            loop = asyncio.get_event_loop()
            num_chunks = await document_processor.process_document(permanent_file_path)
            
            # Initialize QA handler
            vector_store = document_processor.get_vector_store()
            qa_handler = QAHandler(vector_store)
            document_processed = True
            
            # Update document status
            for doc in documents:
                if doc["id"] == file_id:
                    doc["chunks"] = num_chunks
                    doc["status"] = "processed"
                    break
            save_documents(documents)
            
            return ProcessResponse(
                message="Document processed successfully!",
                num_chunks=num_chunks
            )
        except Exception as e:
            # Update document status to error
            for doc in documents:
                if doc["id"] == file_id:
                    doc["status"] = "error"
                    break
            save_documents(documents)
            raise HTTPException(status_code=500, detail=f"Error processing document: {str(e)}")
                
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error handling file upload: {str(e)}")

@app.post("/api/select-document/{document_id}")
async def select_document(document_id: str):
    global document_processor, qa_handler, document_processed
    
    documents = load_documents()
    selected_doc = None
    for doc in documents:
        if doc["id"] == document_id:
            selected_doc = doc
            break
    
    if not selected_doc:
        raise HTTPException(status_code=404, detail="Document not found")
    
    if selected_doc["status"] != "processed":
        raise HTTPException(status_code=400, detail="Document is not processed yet")
    
    # Load the document and process it
    try:
        file_path = os.path.join(UPLOAD_DIR, f"{document_id}_{selected_doc['name']}")
        if not os.path.exists(file_path):
            raise HTTPException(status_code=404, detail="Document file not found")
        
        # Re-process the document
        loop = asyncio.get_event_loop()
        num_chunks = await document_processor.process_document(file_path)
        
        # Initialize QA handler
        vector_store = document_processor.get_vector_store()
        qa_handler = QAHandler(vector_store)
        document_processed = True
        
        return {"message": "Document selected and loaded successfully", "chunks": num_chunks}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error loading document: {str(e)}")

@app.post("/api/ask-question/", response_model=QAResponse)
async def ask_question(request: QARequest):
    global qa_handler, document_processed
    
    if not document_processed or not qa_handler:
        raise HTTPException(status_code=400, detail="Please upload and process a document first.")
    
    try:
        # Ask question asynchronously
        loop = asyncio.get_event_loop()
        response = await qa_handler.ask_question(request.question)
        
        # Format response
        if isinstance(response, dict) and 'result' in response:
            answer = response['result']
            source_docs = []
            if 'source_documents' in response and response['source_documents']:
                source_docs = [doc.page_content for doc in response['source_documents'][:2]]
            return QAResponse(answer=answer, source_documents=source_docs)
        else:
            return QAResponse(answer=str(response), source_documents=[])
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating answer: {str(e)}")

@app.get("/api/status/")
async def get_status():
    return {"document_processed": document_processed, "qa_handler_initialized": qa_handler is not None}

# Serve static files (React frontend)
static_files_dir = os.path.join(os.path.dirname(__file__), "frontend_react", "dist")
if os.path.exists(static_files_dir):
    # Mount static files at root path to serve React assets correctly
    app.mount("/", StaticFiles(directory=static_files_dir, html=True), name="static")
else:
    # Fallback: serve a simple HTML page if React frontend is not built
    @app.get("/", response_class=HTMLResponse)
    async def root_fallback():
        return """
        <!DOCTYPE html>
        <html>
        <head>
            <title>RAG Document QA System</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                .container { max-width: 800px; margin: 0 auto; }
                h1 { color: #333; }
                .info { background-color: #f0f8ff; padding: 20px; border-radius: 5px; }
                .endpoint { background-color: #f5f5f5; padding: 10px; margin: 10px 0; border-left: 4px solid #007acc; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>RAG Document QA System</h1>
                <div class="info">
                    <p>Welcome to the RAG Document QA System API. This backend service provides endpoints for document processing and question answering.</p>
                    <p><strong>Note:</strong> The React frontend has not been built yet. Please build it using <code>npm run build</code> in the frontend_react directory.</p>
                </div>
                
                <h2>Available API Endpoints:</h2>
                <div class="endpoint">
                    <strong>POST /api/process-document/</strong>
                    <p>Upload and process a document (PDF or TXT)</p>
                </div>
                <div class="endpoint">
                    <strong>POST /api/ask-question/</strong>
                    <p>Ask a question about the processed document</p>
                </div>
                <div class="endpoint">
                    <strong>GET /api/status/</strong>
                    <p>Check the processing status</p>
                </div>
            </div>
        </body>
        </html>
        """

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)