import uvicorn
import os
import sys

# Ensure the current directory is in the path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

if __name__ == "__main__":
    try:
        # Try to import uvicorn to see if it exists
        import uvicorn
        print("Starting ML API Service on http://127.0.0.1:8000...")
        uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
    except ImportError:
        print("Error: 'uvicorn' library is not installed.")
        print("Please run: python -m pip install uvicorn")
