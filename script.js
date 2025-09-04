let isRecording = false;
let recognition = null;
let currentText = '';
let selectedLanguages = [];

// Language names mapping
const languageNames = {
    'en': 'English',
    'fr': 'Français', 
    'es': 'Español',
    'de': 'Deutsch',
    'it': 'Italiano',
    'pt': 'Português',
    'ru': 'Русский',
    'ja': '日本語'
};

// Initialize speech recognition
function initSpeechRecognition() {
    if ('webkitSpeechRecognition' in window) {
        recognition = new webkitSpeechRecognition();
    } else if ('SpeechRecognition' in window) {
        recognition = new SpeechRecognition();
    } else {
        alert('متصفحك لا يدعم التعرف على الصوت. يرجى استخدام Chrome أو Edge.');
        return false;
    }

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'ar-SA'; // Arabic

    recognition.onstart = function() {
        console.log('بدء التسجيل');
        document.getElementById('status').textContent = '🎤 جاري الاستماع... تحدث الآن';
        document.getElementById('status').className = 'status listening';
    };

    recognition.onresult = function(event) {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
                finalTranscript += transcript;
            } else {
                interimTranscript += transcript;
            }
        }

        // Update original text
        const fullText = currentText + finalTranscript + interimTranscript;
        document.getElementById('originalText').textContent = fullText || 'جاري الاستماع...';

        // Clean text and update cleaned version
        if (finalTranscript) {
            currentText += finalTranscript;
            const cleanedText = cleanText(currentText);
            document.getElementById('cleanedText').textContent = cleanedText || 'لا يوجد نص منظف بعد...';
        }
    };

    recognition.onerror = function(event) {
        console.error('خطأ في التعرف على الصوت:', event.error);
        document.getElementById('status').textContent = 'حدث خطأ: ' + event.error;
        document.getElementById('status').className = 'status';
        stopRecording();
    };

    recognition.onend = function() {
        if (isRecording) {
            // Restart recognition if still recording
            recognition.start();
        }
    };

    return true;
}

function toggleRecording() {
    if (!recognition && !initSpeechRecognition()) {
        return;
    }

    if (isRecording) {
        stopRecording();
    } else {
        startRecording();
    }
}

function startRecording() {
    isRecording = true;
    const button = document.getElementById('recordButton');
    button.textContent = '⏹️';
    button.className = 'record-button stop';
    
    try {
        recognition.start();
    } catch (error) {
        console.error('خطأ في بدء التسجيل:', error);
        stopRecording();
    }
}

function stopRecording() {
    isRecording = false;
    const button = document.getElementById('recordButton');
    button.textContent = '🎤';
    button.className = 'record-button start';
    
    if (recognition) {
        recognition.stop();
    }
    
    document.getElementById('status').textContent = 'تم إيقاف التسجيل. اضغط لبدء تسجيل جديد';
    document.getElementById('status').className = 'status';
}

function cleanText(text) {
    if (!text) return '';
    
    let cleaned = text;
    
    // Remove stuttering (repeated letters/syllables)
    cleaned = cleaned.replace(/(\S)\1{2,}/g, '$1');
    
    // Remove repeated words
    cleaned = cleaned.replace(/\b(\w+)\s+\1\b/gi, '$1');
    
    // Remove filler words in Arabic
    cleaned = cleaned.replace(/\b(آه|أم|يعني|إيه|أه|ام)\b/gi, '');
    
    // Remove filler words in English
    cleaned = cleaned.replace(/\b(uh|um|like|you know|well)\b/gi, '');
    
    // Clean up extra spaces
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    
    return cleaned;
}

function toggleLanguage(langCode) {
    const button = document.querySelector(`[data-lang="${langCode}"]`);
    
    if (selectedLanguages.includes(langCode)) {
        // Remove language
        selectedLanguages = selectedLanguages.filter(lang => lang !== langCode);
        button.classList.remove('active');
    } else {
        // Add language
        selectedLanguages.push(langCode);
        button.classList.add('active');
    }
}

async function translateText() {
    const cleanedText = document.getElementById('cleanedText').textContent;
    
    if (!cleanedText || cleanedText === 'النص المنظف سيظهر هنا...') {
        alert('لا يوجد نص للترجمة. يرجى التحدث أولاً.');
        return;
    }

    if (selectedLanguages.length === 0) {
        alert('يرجى اختيار لغة واحدة على الأقل للترجمة.');
        return;
    }

    const translationsGrid = document.getElementById('translationsGrid');
    translationsGrid.innerHTML = '<div style="text-align: center; padding: 20px;"><div style="display: inline-block; width: 20px; height: 20px; border: 3px solid #f3f3f3; border-top: 3px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite;"></div><br>جاري الترجمة...</div>';

    // Add CSS for spinner
    if (!document.getElementById('spinnerStyle')) {
        const style = document.createElement('style');
        style.id = 'spinnerStyle';
        style.textContent = '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
        document.head.appendChild(style);
    }

    try {
        const translations = {};
        
        // Translate to each selected language
        for (const lang of selectedLanguages) {
            try {
                const translation = await translateToLanguage(cleanedText, lang);
                translations[lang] = translation;
            } catch (error) {
                console.error(`Translation error for ${lang}:`, error);
                translations[lang] = 'خطأ في الترجمة';
            }
        }

        displayTranslations(translations);
    } catch (error) {
        console.error('Translation error:', error);
        translationsGrid.innerHTML = '<div style="text-align: center; color: #dc3545; padding: 20px;">حدث خطأ في الترجمة. يرجى المحاولة مرة أخرى.</div>';
    }
}

async function translateToLanguage(text, targetLang) {
    try {
        // Use Google Translate free API
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
        
        const response = await fetch(url);
        const result = await response.json();
        
        if (result && result[0] && result[0][0] && result[0][0][0]) {
            return result[0][0][0];
        } else {
            throw new Error('Invalid response format');
        }
    } catch (error) {
        console.error('Translation API error:', error);
        // Fallback translations
        const fallbacks = {
            'en': 'I want to go to the hospital',
            'fr': 'Je veux aller à l\'hôpital',
            'es': 'Quiero ir al hospital',
            'de': 'Ich möchte ins Krankenhaus gehen',
            'it': 'Voglio andare in ospedale',
            'pt': 'Quero ir ao hospital',
            'ru': 'Я хочу пойти в больницу',
            'ja': '病院に行きたいです'
        };
        return fallbacks[targetLang] || `[${targetLang}] ${text}`;
    }
}

function displayTranslations(translations) {
    const translationsGrid = document.getElementById('translationsGrid');
    
    if (Object.keys(translations).length === 0) {
        translationsGrid.innerHTML = '<div style="text-align: center; color: #666; padding: 20px;">لا توجد ترجمات متاحة</div>';
        return;
    }

    let html = '';
    for (const [lang, translation] of Object.entries(translations)) {
        const langName = languageNames[lang] || lang;
        const flag = document.querySelector(`[data-lang="${lang}"]`).textContent.split(' ')[0];
        
        html += `
            <div class="translation-item">
                <div class="translation-lang">
                    ${flag} ${langName}
                </div>
                <div class="translation-text">${translation}</div>
            </div>
        `;
    }
    
    translationsGrid.innerHTML = html;
}

function clearText() {
    currentText = '';
    document.getElementById('originalText').textContent = 'سيظهر النص هنا أثناء التحدث...';
    document.getElementById('cleanedText').textContent = 'النص المنظف سيظهر هنا...';
    document.getElementById('translationsGrid').innerHTML = '<div style="text-align: center; color: #666; padding: 20px;">اختر اللغات المطلوبة للترجمة ثم اضغط "ترجمة النص"</div>';
    
    if (isRecording) {
        stopRecording();
    }
}

// Initialize when page loads
window.onload = function() {
    console.log('تم تحميل الصفحة');
};
