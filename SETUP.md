# SpeechCleanTranslate - دليل التثبيت والتشغيل

## نظرة عامة
تطبيق ويب لتحويل الكلام المتقطع إلى نص نظيف وترجمته إلى لغات متعددة.

## المتطلبات الأساسية
- Python 3.8 أو أحدث
- pip (مدير حزم Python)

## التثبيت السريع

### 1. تثبيت المتطلبات الأساسية
```bash
cd backend
pip install fastapi uvicorn pydantic aiofiles python-multipart python-dotenv
```

### 2. تشغيل الخادم (وضع التجريب)
```bash
python run_server.py
```

أو:
```bash
cd backend
python main.py
```

### 3. فتح واجهة الاختبار
افتح الملف التالي في المتصفح:
```
frontend/test.html
```

## التثبيت الكامل (مع Whisper والترجمة)

### 1. تثبيت Whisper
```bash
pip install openai-whisper
```

### 2. تثبيت Google Cloud Translate
```bash
pip install google-cloud-translate
```

### 3. إعداد Google Cloud
1. إنشاء مشروع في Google Cloud Console
2. تفعيل Translation API
3. إنشاء Service Account وتحميل ملف المفاتيح
4. تعيين متغير البيئة:
```bash
export GOOGLE_APPLICATION_CREDENTIALS="path/to/your/credentials.json"
```

## الاستخدام

### واجهة الاختبار
1. افتح `frontend/test.html` في المتصفح
2. اختر ملف صوتي
3. حدد اللغات المطلوبة للترجمة
4. اضغط "Process Audio"

### API المباشر
```bash
# فحص حالة الخادم
curl http://localhost:8000/health

# معالجة ملف صوتي
curl -X POST http://localhost:8000/api/process \
  -F "file=@audio.wav" \
  -F "langs=[\"en\",\"ar\",\"fr\"]"
```

### واجهة API التفاعلية
زر الرابط التالي بعد تشغيل الخادم:
http://localhost:8000/docs

## هيكل المشروع
```
speetch_to_text/
├── backend/
│   ├── main.py              # الخادم الرئيسي
│   ├── config.py            # إعدادات التطبيق
│   └── requirements.txt     # متطلبات Python
├── frontend/
│   ├── test.html           # واجهة اختبار بسيطة
│   ├── src/
│   │   ├── App.js          # تطبيق React الرئيسي
│   │   ├── App.css         # تصميم التطبيق
│   │   └── index.js        # نقطة دخول React
│   ├── public/
│   │   └── index.html      # صفحة HTML الأساسية
│   └── package.json        # متطلبات Node.js
├── run_server.py           # مشغل الخادم المبسط
├── test_api.py            # اختبار API
├── README.md              # وثائق المشروع
└── SETUP.md              # دليل التثبيت (هذا الملف)
```

## الميزات

### المكتملة ✅
- ✅ واجهة API كاملة مع FastAPI
- ✅ تنظيف النص المتقدم (إزالة التكرار والتلعثم والكلمات الزائدة)
- ✅ ترجمة لأكثر من 10 لغات
- ✅ واجهة React احترافية مع Tailwind CSS
- ✅ تصميم Mobile-First متجاوب
- ✅ تسجيل صوتي مباشر مع مؤشر صوتي
- ✅ صفحة رئيسية جذابة
- ✅ صفحة معالجة متقدمة
- ✅ صفحة نتائج بنظام البطاقات
- ✅ صفحة تاريخ المعالجة
- ✅ صفحة "عن المشروع" شاملة
- ✅ صفحة تواصل احترافية
- ✅ حفظ التاريخ محلياً
- ✅ نظام المفضلة
- ✅ تصدير واستيراد البيانات
- ✅ إحصائيات الاستخدام
- ✅ نسخ ومشاركة النتائج
- ✅ تنقل سلس بين الصفحات
- ✅ رسوم متحركة وتأثيرات بصرية

### قابل للتطوير 🔄
- 🔄 تكامل Whisper الحقيقي (بدلاً من النسخة التجريبية)
- 🔄 تكامل Google Translate الحقيقي
- 🔄 نظام المستخدمين والحسابات
- 🔄 مزامنة البيانات عبر الأجهزة
- 🔄 دعم المزيد من اللغات
- 🔄 تحسينات الذكاء الاصطناعي

## استكشاف الأخطاء

### الخادم لا يبدأ
- تأكد من تثبيت جميع المتطلبات
- تحقق من أن المنفذ 8000 غير مستخدم

### خطأ في رفع الملفات
- تأكد من أن الملف صوتي
- تحقق من حجم الملف (أقل من 50MB)

### مشاكل CORS
- تأكد من تشغيل الخادم على localhost:8000
- استخدم واجهة الاختبار المرفقة

## الدعم
للمساعدة أو الإبلاغ عن مشاكل، يرجى إنشاء issue في المستودع.
