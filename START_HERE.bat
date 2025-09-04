@echo off
echo ========================================
echo    SpeechCleanTranslate - تشغيل سريع
echo ========================================
echo.

echo 🔧 تثبيت المتطلبات...
cd backend
pip install fastapi uvicorn pydantic python-multipart aiofiles requests

echo.
echo 🚀 تشغيل الخادم...
echo 📡 الخادم سيعمل على: http://localhost:8001
echo 🌐 افتح الموقع: frontend/index.html
echo.

python main.py

pause
