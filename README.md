# FastAPI RAG Document QA System

This is a FastAPI implementation of the RAG Document QA System, equivalent to the Streamlit version but with a REST API backend and modern React frontend.

## Project Structure

```
fastapi_rag/
├── main.py                 # FastAPI backend application
├── build_frontend.py       # Script to build React frontend
├── run_full_app.py         # Script to run both frontend and backend
├── requirements.txt        # FastAPI dependencies
├── frontend/               # Simple HTML frontend (legacy)
├── frontend_react/         # Modern React frontend
│   ├── src/                # React source code
│   ├── public/             # Static assets
│   ├── package.json        # Frontend dependencies
│   └── README.md           # Frontend documentation
```

## Setup and Installation

1. Install the required backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Make sure the parent directory dependencies are installed (from the main project):
   ```bash
   pip install -r ../requirements.txt
   ```

3. For the React frontend, navigate to the frontend_react directory and install dependencies:
   ```bash
   cd frontend_react
   npm install
   ```

## Running the Application

### Option 1: Run Backend Only (with built frontend)
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Or run directly:
```bash
python main.py
```

The backend API and frontend will be available at: http://localhost:8000

### Option 2: Run Full Application with Script
```bash
python run_full_app.py
```

This script provides options to:
1. Run backend only (production mode)
2. Run frontend in development mode
3. Run both backend and frontend development servers

### Option 3: Run Frontend Development Server Separately
```bash
cd frontend_react
npm run dev
```

The frontend will be available at: http://localhost:3000

## API Endpoints

- `GET /` - Health check endpoint
- `POST /api/process-document/` - Upload and process a document
- `POST /api/ask-question/` - Ask a question about the processed document
- `GET /api/status/` - Check if a document has been processed

## React Frontend Features

The new React frontend includes:

1. **5 Interactive Pages**:
   - Home: Overview and quick actions
   - Upload: Document upload and processing
   - QA: Question answering interface
   - Documents: Document management
   - Settings: Configuration options

2. **Modern UI/UX**:
   - Responsive design with Tailwind CSS
   - Interactive components with loading states
   - Form validation and error handling
   - Clean, professional appearance

3. **Technical Features**:
   - TypeScript for type safety
   - React Router for navigation
   - Axios for API communication
   - Vite for fast development

## Usage

1. Start the application using one of the methods above
2. Open your browser to the appropriate URL
3. Upload a PDF or TXT document
4. Click "Process Document"
5. Once processing is complete, ask questions in the QA section
6. View and manage documents in the Documents section
7. Adjust settings in the Settings section

## Key Differences from Streamlit Version

1. **Backend-Frontend Separation**: The FastAPI version separates the backend API from the frontend
2. **REST API**: All functionality is exposed through REST endpoints with /api prefix
3. **Modern Frontend**: React with TypeScript and Tailwind CSS
4. **State Management**: Uses global variables instead of Streamlit's session state
5. **Deployment**: Can be deployed separately as a web service

## Architecture

The FastAPI implementation maintains the same core logic as the Streamlit version:

1. **Document Processing**:
   - PDF/TXT files are loaded using LangChain loaders
   - Documents are split into chunks using RecursiveCharacterTextSplitter
   - Chunks are embedded using the sentence-transformers model
   - Embeddings are stored in ChromaDB vector database

2. **Question Answering**:
   - User questions are processed by the QA handler
   - Relevant document chunks are retrieved from ChromaDB
   - Google Gemini AI generates answers based on retrieved context
   - Source documents are provided for verification

The main difference is in how the user interface communicates with the backend logic.