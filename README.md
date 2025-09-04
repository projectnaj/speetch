# SpeechCleanTranslate

Web application to convert stuttered speech to clean text and translate it into multiple languages.

## Features

- Upload or record audio files
- Convert speech to text using Whisper
- Clean text by removing stutters and filler words
- Translate cleaned text into multiple languages
- Download results as text files

## Tech Stack

### Backend
- FastAPI
- Whisper for speech-to-text (supports open-source faster-whisper)
- LibreTranslate (open-source) or Google Translate API for translation
- Python 3.8+

### Frontend
- React.js
- Modern UI for audio upload and results display

## Setup Instructions

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `pip install -r requirements.txt`
3. (Optional) Whisper prerequisites: install FFmpeg (required for many formats)
4. Set up Google Cloud credentials for Translation (and Speech if used):
   - Create a Service Account with access to Translate API (and Speech-to-Text if desired)
   - Download JSON key and set env var:
     - Windows PowerShell: `setx GOOGLE_APPLICATION_CREDENTIALS "C:\\path\\to\\key.json"`
     - Linux/macOS: `export GOOGLE_APPLICATION_CREDENTIALS="/path/to/key.json"`
5. Choose STT backend (default Whisper):
   - `STT_BACKEND=whisper` (default), `STT_BACKEND=faster` (faster-whisper), or `STT_BACKEND=gcloud`
   - Optional: `FAST_WHISPER_DEVICE=cpu|cuda`, `FAST_WHISPER_COMPUTE=int8|float16|float32`
6. (Optional) LibreTranslate setup for open-source translation:
   - Run a LibreTranslate server (e.g., `docker run -p 5000:5000 libretranslate/libretranslate`)
   - Set `LT_URL=http://localhost:5000` and (if needed) `LT_API_KEY=...`
7. Run the server: `uvicorn main:app --reload`

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm start`
   - The dev server proxies API calls to `http://localhost:8000`

## Usage

1. Upload an audio file or record directly
2. Select target languages for translation
3. Click "Process" to get cleaned text and translations
4. Download results as needed

## API Endpoints

- `POST /api/process` - Process audio file and return cleaned text with translations

- `POST /api/process-live` - Send short audio chunks during recording for live partial results
  - Returns `{ original, cleaned, translations, is_live: true }`

Request (multipart/form-data):
- `file`: audio file (wav/mp3/ogg/webm/m4a; Whisper handles most with FFmpeg)
- `langs`: JSON-encoded array of language codes, e.g. `["en","ar","fr"]`

Response JSON:
```
{
  "original": "...",
  "cleaned": "...",
  "translations": { "en": "...", "ar": "..." }
}
```

### Environment Variables

- `WHISPER_MODEL` (default `base`)
- `STT_BACKEND` = `whisper` | `faster` | `gcloud`
- `FAST_WHISPER_DEVICE` = `cpu` | `cuda`
- `FAST_WHISPER_COMPUTE` = `int8` | `float16` | `float32`
- `GOOGLE_APPLICATION_CREDENTIALS` (if using Google backends)
- `LT_URL` (LibreTranslate), `LT_API_KEY` (optional)
- `LIVE_MAX_LANGS` (limit translations per live chunk; default 2)
