import uvicorn
import os
import sys

# Ensure the current directory is in the path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

if __name__ == "__main__":
    try:
        # Try to import uvicorn to see if it exists
        import uvicorn
        port = int(os.environ.get("PORT", 8000))
        print(f"Starting ML API Service on http://0.0.0.0:{port}...")
        uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=True)
    except ImportError:
        print("Error: 'uvicorn' library is not installed.")
        print("Please run: python -m pip install uvicorn")
