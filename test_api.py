#!/usr/bin/env python3
"""
Test script for SpeechCleanTranslate API
"""

import requests
import json
import io

def test_health_endpoint():
    """Test the health endpoint"""
    try:
        response = requests.get("http://localhost:8001/health")
        print(f"Health check status: {response.status_code}")
        print(f"Response: {response.json()}")
        return response.status_code == 200
    except Exception as e:
        print(f"Health check failed: {e}")
        return False

def test_process_endpoint():
    """Test the process endpoint with a dummy file"""
    try:
        # Create a dummy audio file (just bytes)
        dummy_audio = b"dummy audio content for testing"
        
        # Prepare the request
        files = {
            'file': ('test_audio.wav', io.BytesIO(dummy_audio), 'audio/wav')
        }
        data = {
            'langs': json.dumps(['en', 'ar', 'fr'])
        }
        
        response = requests.post("http://localhost:8001/api/process", files=files, data=data)
        print(f"Process endpoint status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print("✅ API Response:")
            print(f"Original: {result['original']}")
            print(f"Cleaned: {result['cleaned']}")
            print("Translations:")
            for lang, text in result['translations'].items():
                print(f"  {lang}: {text}")
            return True
        else:
            print(f"❌ Error: {response.text}")
            return False
            
    except Exception as e:
        print(f"Process test failed: {e}")
        return False

def main():
    print("🧪 Testing SpeechCleanTranslate API...")
    print("=" * 50)
    
    # Test health endpoint
    print("1. Testing health endpoint...")
    health_ok = test_health_endpoint()
    print()
    
    if health_ok:
        # Test process endpoint
        print("2. Testing process endpoint...")
        process_ok = test_process_endpoint()
        print()
        
        if process_ok:
            print("🎉 All tests passed! API is working correctly.")
        else:
            print("❌ Process endpoint test failed.")
    else:
        print("❌ Health check failed. Make sure the server is running.")

if __name__ == "__main__":
    main()
