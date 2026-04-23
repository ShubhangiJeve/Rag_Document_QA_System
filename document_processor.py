import asyncio
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import PyPDFLoader, TextLoader
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
from config import CHUNK_SIZE, CHUNK_OVERLAP, CHROMA_DB_DIR
import os

class DocumentProcessor:
    def __init__(self):
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=CHUNK_SIZE,
            chunk_overlap=CHUNK_OVERLAP
        )
        # Use local sentence-transformers model instead of Google embeddings
        # Try to load local model, fallback to remote if not available
        try:
            self.embeddings = HuggingFaceEmbeddings(
                model_name="sentence-transformers/all-MiniLM-L6-v2",
                cache_folder="./local_models"
            )
            print("Using sentence-transformers model (cached locally or will cache during download)")
        except Exception as e:
            print(f"Error loading embeddings model: {e}")
            # Fallback to a simpler model
            self.embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
        self.vector_store = None

    async def load_document(self, file_path):
        """Load document based on file extension"""
        if file_path.endswith(".pdf"):
            loader = PyPDFLoader(file_path)
        elif file_path.endswith(".txt"):
            loader = TextLoader(file_path)
        else:
            raise ValueError("Unsupported file type. Please upload a PDF or TXT file.")
        
        # Run the synchronous loader in a thread pool to make it async
        loop = asyncio.get_event_loop()
        documents = await loop.run_in_executor(None, loader.load)
        return documents

    async def process_document(self, file_path):
        """Process document: load, split, and store in vector database"""
        try:
            # Load document
            documents = await self.load_document(file_path)
            
            # Split document into chunks
            loop = asyncio.get_event_loop()
            texts = await loop.run_in_executor(None, self.text_splitter.split_documents, documents)
            
            # Create or update vector store
            self.vector_store = await loop.run_in_executor(
                None, 
                lambda: Chroma.from_documents(
                    texts,
                    self.embeddings,
                    persist_directory=CHROMA_DB_DIR
                )
            )
            
            return len(texts)
        except Exception as e:
            raise Exception(f"Error processing document: {str(e)}")

    def get_vector_store(self):
        """Return the vector store"""
        return self.vector_store