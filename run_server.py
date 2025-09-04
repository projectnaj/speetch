#!/usr/bin/env python3
"""
Simple server runner for SpeechCleanTranslate (ASCII-safe prints)
"""

import uvicorn
import os
import sys


def main():
    print("Starting SpeechCleanTranslate Server...")
    print("=" * 50)

    # Change to backend directory
    backend_dir = os.path.join(os.path.dirname(__file__), 'backend')
    if os.path.exists(backend_dir):
        os.chdir(backend_dir)
        print(f"Changed to backend directory: {backend_dir}")

    print("Server will be available at:")
    print("   - API: http://localhost:8000")
    print("   - Docs: http://localhost:8000/docs")
    print("   - Test Interface: open frontend/test.html in your browser")
    print()
    print("Note: Using configured STT backend (Whisper default).")
    print("   To enable real speech recognition, install:")
    print("   pip install openai-whisper google-cloud-translate")
    print()
    print("Press Ctrl+C to stop the server")
    print("=" * 50)

    try:
        uvicorn.run(
            "main:app",
            host="0.0.0.0",
            port=8000,
            reload=True,
            log_level="info",
        )
    except KeyboardInterrupt:
        print("\nServer stopped by user")
    except Exception as e:
        print(f"Error starting server: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()

