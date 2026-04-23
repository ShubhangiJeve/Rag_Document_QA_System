"""
Script to run both the FastAPI backend and React frontend
"""

import subprocess
import threading
import time
import os
from pathlib import Path

def run_backend():
    """Run the FastAPI backend"""
    try:
        # Run the FastAPI app
        subprocess.run(["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"], 
                      cwd=os.path.dirname(os.path.abspath(__file__)), shell=True)
    except Exception as e:
        print(f"Error running backend: {e}")

def run_frontend_dev():
    """Run the React frontend in development mode"""
    try:
        frontend_dir = Path(__file__).parent / "frontend_react"
        if frontend_dir.exists():
            subprocess.run(["npm", "run", "dev"], cwd=frontend_dir, shell=True)
        else:
            print("Frontend directory not found!")
    except Exception as e:
        print(f"Error running frontend: {e}")

def main():
    print("RAG Document QA System")
    print("=" * 50)
    print("1. Run backend only (production mode)")
    print("2. Run frontend in development mode")
    print("3. Run both (backend and frontend dev server)")
    
    choice = input("Enter your choice (1-3): ").strip()
    
    if choice == "1":
        print("Starting backend server...")
        print("Access the API at: http://localhost:8000")
        run_backend()
    elif choice == "2":
        print("Starting frontend development server...")
        print("Access the frontend at: http://localhost:3000")
        run_frontend_dev()
    elif choice == "3":
        print("Starting both backend and frontend...")
        print("API will be available at: http://localhost:8000")
        print("Frontend will be available at: http://localhost:3000")
        
        # Run backend in a separate thread
        backend_thread = threading.Thread(target=run_backend)
        backend_thread.daemon = True
        backend_thread.start()
        
        # Give backend some time to start
        time.sleep(3)
        
        # Run frontend
        run_frontend_dev()
    else:
        print("Invalid choice. Please run the script again and select 1, 2, or 3.")

if __name__ == "__main__":
    main()