#!/usr/bin/env python3
"""
Test Google Translate API directly
"""

import requests
import json

def test_google_translate():
    print("🧪 Testing Google Translate API...")
    
    text = "Hello how are you today"
    target_lang = "ar"
    
    try:
        # Use Google Translate free API
        url = "https://translate.googleapis.com/translate_a/single"
        params = {
            'client': 'gtx',
            'sl': 'auto',  # Auto-detect source language
            'tl': target_lang,
            'dt': 't',
            'q': text
        }
        
        print(f"🌐 Translating: '{text}' to {target_lang}")
        print(f"📡 URL: {url}")
        print(f"📋 Params: {params}")
        
        response = requests.get(url, params=params, timeout=10)
        print(f"📊 Status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print(f"📄 Raw response: {result}")
            
            if result and len(result) > 0 and len(result[0]) > 0:
                translated = result[0][0][0]
                print(f"✅ Translation: {translated}")
            else:
                print("❌ No translation found in response")
        else:
            print(f"❌ HTTP Error: {response.status_code}")
            print(f"📄 Response: {response.text}")
        
    except Exception as e:
        print(f"❌ Translation error: {e}")

if __name__ == "__main__":
    test_google_translate()
