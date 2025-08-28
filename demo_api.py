#!/usr/bin/env python3
"""
Demo script for Grass AI API endpoints
Run this after starting the Flask server (python app.py)
"""

import requests
import json

# Server configuration
BASE_URL = "http://localhost:5000"

def test_api_status():
    """Test the API status endpoint"""
    print("🔍 Testing API Status...")
    try:
        response = requests.get(f"{BASE_URL}/api/status")
        if response.status_code == 200:
            data = response.json()
            print("✅ API Status: Online")
            print(f"   Services: {data['services']}")
            print(f"   Version: {data['version']}")
        else:
            print(f"❌ API Status check failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error connecting to API: {e}")
    print()

def test_chat_service():
    """Test the chat service endpoint"""
    print("💬 Testing Chat Service...")
    try:
        payload = {
            "message": "Hello Grass AI! How can you help me today?"
        }
        response = requests.post(f"{BASE_URL}/api/chat", json=payload)
        if response.status_code == 200:
            data = response.json()
            print("✅ Chat Service: Working")
            print(f"   Response: {data['response'][:100]}...")
        else:
            print(f"❌ Chat service failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing chat service: {e}")
    print()

def test_search_service():
    """Test the deep search endpoint"""
    print("🔍 Testing Deep Search...")
    try:
        payload = {
            "query": "artificial intelligence machine learning"
        }
        response = requests.post(f"{BASE_URL}/api/search", json=payload)
        if response.status_code == 200:
            data = response.json()
            print("✅ Deep Search: Working")
            print(f"   Found {data['total_results']} results")
            print(f"   Search time: {data['search_time']}")
            for i, result in enumerate(data['results'], 1):
                print(f"   {i}. {result['title']} (Score: {result['relevance_score']})")
        else:
            print(f"❌ Search service failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing search service: {e}")
    print()

def test_contact_form():
    """Test the contact form endpoint"""
    print("📧 Testing Contact Form...")
    try:
        payload = {
            "name": "Demo User",
            "email": "demo@example.com",
            "subject": "API Testing",
            "message": "This is a test message from the demo script."
        }
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        if response.status_code == 200:
            data = response.json()
            print("✅ Contact Form: Working")
            print(f"   Message: {data['message']}")
        else:
            print(f"❌ Contact form failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing contact form: {e}")
    print()

def test_new_processing_api():
    """Test the new processing endpoint"""
    print("🤖 Testing New Processing API...")
    try:
        # Test chat mode
        payload = {
            'message': 'Hello! Can you explain what Grass AI does?',
            'mode': 'chat',
            'web_search': 'false'
        }
        response = requests.post(f"{BASE_URL}/api/process", data=payload)
        if response.status_code == 200:
            data = response.json()
            print("✅ Processing API (Chat): Working")
            print(f"   Response: {data['response'][:100]}...")
            print(f"   Mode: {data['mode']}")
        else:
            print(f"❌ Processing API failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error testing processing API: {e}")
    print()

def check_server():
    """Check if server is running"""
    try:
        response = requests.get(f"{BASE_URL}/api/status", timeout=5)
        return response.status_code == 200
    except:
        return False

def main():
    """Run all API tests"""
    print("🌱 Grass AI API Demo")
    print("=" * 50)
    
    # Check if server is running
    if not check_server():
        print("❌ Server is not running!")
        print("Please start the Flask server first:")
        print("1. Install dependencies: pip install -r requirements.txt")
        print("2. Start server: python app.py")
        print("3. Then run this demo again")
        return
    
    print("✅ Server is running!")
    print("=" * 50)
    print()
    
    test_api_status()
    test_new_processing_api()
    test_chat_service()
    test_search_service()
    test_contact_form()
    
    print("🎉 Demo completed!")
    print("Visit http://localhost:5000 to see the beautiful landing page")
    print("Visit http://localhost:5000/home to access the new chat interface")

if __name__ == "__main__":
    main()
