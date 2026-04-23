import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configuration settings
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY", "")
if not GOOGLE_API_KEY or GOOGLE_API_KEY == "your_google_api_key_here":
    print("Warning: Google API key not set. Please set it in the .env file.")

CHROMA_DB_DIR = "./chroma_db"
CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200
# EMBEDDING_MODEL is no longer needed as we're using local sentence-transformers model
LLM_MODEL = "gemini-2.5-flash"
TEMPERATURE = 0.3

# Safety settings removed as requested