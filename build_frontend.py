"""
Build script for the React frontend
This script will build the React frontend and copy the built files to the dist directory
"""

import os
import subprocess
import shutil
from pathlib import Path

def build_frontend():
    # Get the current directory
    current_dir = Path(__file__).parent.absolute()
    frontend_dir = current_dir / "frontend_react"
    dist_dir = frontend_dir / "dist"
    
    # Check if frontend directory exists
    if not frontend_dir.exists():
        print("Frontend directory not found!")
        return False
    
    # Change to frontend directory
    os.chdir(frontend_dir)
    
    # Check if node_modules exists, if not install dependencies
    node_modules_dir = frontend_dir / "node_modules"
    if not node_modules_dir.exists():
        print("Installing frontend dependencies...")
        try:
            subprocess.run(["npm", "install"], check=True)
        except subprocess.CalledProcessError:
            print("Failed to install dependencies. Please make sure npm is installed.")
            return False
    
    # Build the frontend
    print("Building frontend...")
    try:
        subprocess.run(["npm", "run", "build"], check=True)
    except subprocess.CalledProcessError:
        print("Failed to build frontend.")
        return False
    
    # Check if dist directory was created
    if not dist_dir.exists():
        print("Build failed - dist directory not found.")
        return False
    
    print("Frontend built successfully!")
    print(f"Built files are in: {dist_dir}")
    return True

if __name__ == "__main__":
    build_frontend()