"""
Simple HTTP server to serve the frontend files for the FastAPI RAG application.
This avoids import issues by using Python's built-in HTTP server for static files.
"""

import os
import http.server
import socketserver
from pathlib import Path

def serve_frontend():
    # Get the directory where this script is located
    current_dir = Path(__file__).parent.absolute()
    frontend_dir = current_dir / "frontend"
    
    if not frontend_dir.exists():
        print("Frontend directory not found. Please ensure the frontend files are in the 'frontend' directory.")
        return
    
    # Change to the frontend directory
    os.chdir(frontend_dir)
    
    # Set up the HTTP server
    PORT = 8080
    Handler = http.server.SimpleHTTPRequestHandler
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"Frontend server started at http://localhost:{PORT}")
        print("Press CTRL+C to stop the server")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")

if __name__ == "__main__":
    serve_frontend()