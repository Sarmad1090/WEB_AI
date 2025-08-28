from flask import Flask, render_template, request, jsonify, send_from_directory
import os
import base64
from datetime import datetime
from groq import Groq
from werkzeug.utils import secure_filename

app = Flask(__name__)

# Configuration
app.config['SECRET_KEY'] = 'grass-ai-secret-key-2025'
app.config['DEBUG'] = True
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Groq API Configuration
GROQ_API_KEY = os.environ.get('GROQ_API_KEY', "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")
try:
    groq_client = Groq(api_key=GROQ_API_KEY)
except Exception as e:
    print(f"Warning: Groq client initialization failed: {e}")
    groq_client = None

# Upload configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp', 'mp3', 'wav', 'ogg', 'm4a', 'flac', 'pdf', 'txt', 'doc', 'docx'}

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# Helper Functions
def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def encode_image(image_path):
    """Encode image to base64"""
    with open(image_path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode('utf-8')

def process_with_groq(message, image_path=None, mode='chat', web_search=False):
    """Process message with Groq API"""
    # Check if Groq client is available
    if groq_client is None:
        return "I apologize, but the AI service is currently unavailable. Please check the Groq API configuration."
    
    try:
        # Prepare the message content
        content = []
        
        # Add text content
        if web_search and mode == 'search':
            content.append({
                "type": "text", 
                "text": f"Please search and provide comprehensive information about: {message}"
            })
        elif mode == 'transcribe':
            content.append({
                "type": "text", 
                "text": f"Please help with transcription or audio analysis: {message}"
            })
        else:
            content.append({
                "type": "text", 
                "text": message
            })
        
        # Add image if provided
        if image_path and os.path.exists(image_path):
            base64_image = encode_image(image_path)
            content.append({
                "type": "image_url",
                "image_url": {
                    "url": f"data:image/jpeg;base64,{base64_image}",
                },
            })
        
        # Create chat completion
        chat_completion = groq_client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are Grass AI, an advanced AI assistant. You are helpful, informative, and provide detailed responses. If you receive an image, analyze it thoroughly and provide insights."
                },
                {
                    "role": "user",
                    "content": content,
                }
            ],
                   model="meta-llama/llama-4-maverick-17b-128e-instruct"


,  # Updated model
            max_tokens=1000,
            temperature=0.7
        )
        
        return chat_completion.choices[0].message.content
        
    except Exception as e:
        print(f"Error with Groq API: {str(e)}")
        return f"I apologize, but I'm experiencing technical difficulties. Error: {str(e)}"

# Routes
@app.route('/')
def index():
    """Main landing page route"""
    return render_template('index.html')

@app.route('/home')
def home():
    """Home page with chat interface"""
    return render_template('home.html')

@app.route('/api/contact', methods=['POST'])
def contact():
    """Handle contact form submissions"""
    try:
        data = request.get_json()
        
        # Extract form data
        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        subject = data.get('subject', '').strip()
        message = data.get('message', '').strip()
        
        # Basic validation
        if not all([name, email, subject, message]):
            return jsonify({
                'success': False,
                'error': 'All fields are required'
            }), 400
        
        # Email validation (basic)
        if '@' not in email or '.' not in email:
            return jsonify({
                'success': False,
                'error': 'Please enter a valid email address'
            }), 400
        
        # Here you would typically save to database or send email
        # For now, we'll just log the submission
        print(f"Contact form submission at {datetime.now()}:")
        print(f"Name: {name}")
        print(f"Email: {email}")
        print(f"Subject: {subject}")
        print(f"Message: {message}")
        
        return jsonify({
            'success': True,
            'message': 'Thank you for your message! We\'ll get back to you soon.'
        })
        
    except Exception as e:
        print(f"Error processing contact form: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'An error occurred while processing your message'
        }), 500

@app.route('/api/chat', methods=['POST'])
def chat_service():
    """Chat service API endpoint"""
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        
        if not user_message:
            return jsonify({
                'success': False,
                'error': 'Message is required'
            }), 400
        
        # Simple echo response for demo
        # In a real application, this would integrate with an AI model
        response_message = f"Hello! You said: '{user_message}'. This is a demo response from Grass AI Chat Service. Our advanced AI is currently processing your request and will provide intelligent responses based on context and natural language understanding."
        
        return jsonify({
            'success': True,
            'response': response_message,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        print(f"Error in chat service: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Chat service is temporarily unavailable'
        }), 500

@app.route('/api/transcribe', methods=['POST'])
def transcribe_service():
    """Transcription service API endpoint"""
    try:
        # Check if file was uploaded
        if 'audio' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No audio file provided'
            }), 400
        
        file = request.files['audio']
        
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No file selected'
            }), 400
        
        # Check file type (basic validation)
        allowed_extensions = {'mp3', 'wav', 'ogg', 'm4a', 'flac'}
        file_extension = file.filename.rsplit('.', 1)[1].lower() if '.' in file.filename else ''
        
        if file_extension not in allowed_extensions:
            return jsonify({
                'success': False,
                'error': 'Unsupported file format. Please upload MP3, WAV, OGG, M4A, or FLAC files.'
            }), 400
        
        # Demo response
        # In a real application, this would process the audio file
        transcription = "This is a demo transcription from Grass AI Transcriber. Your audio file has been processed using advanced speech-to-text technology with 99% accuracy rate and real-time processing capabilities."
        
        return jsonify({
            'success': True,
            'transcription': transcription,
            'confidence': 0.95,
            'duration': '00:01:23',
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        print(f"Error in transcription service: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Transcription service is temporarily unavailable'
        }), 500

@app.route('/api/search', methods=['POST'])
def deep_search():
    """Deep search API endpoint"""
    try:
        data = request.get_json()
        query = data.get('query', '').strip()
        
        if not query:
            return jsonify({
                'success': False,
                'error': 'Search query is required'
            }), 400
        
        # Demo search results
        # In a real application, this would use advanced search algorithms
        results = [
            {
                'title': f'Advanced AI Research on "{query}"',
                'snippet': f'Comprehensive analysis of {query} using cutting-edge artificial intelligence and machine learning techniques.',
                'url': 'https://example.com/research/ai-analysis',
                'relevance_score': 0.95
            },
            {
                'title': f'Deep Learning Applications for {query}',
                'snippet': f'Exploring practical applications of deep learning in the context of {query} with real-world examples.',
                'url': 'https://example.com/applications/deep-learning',
                'relevance_score': 0.88
            },
            {
                'title': f'{query} - Industry Best Practices',
                'snippet': f'Industry-leading best practices and methodologies for implementing {query} solutions.',
                'url': 'https://example.com/best-practices',
                'relevance_score': 0.82
            }
        ]
        
        return jsonify({
            'success': True,
            'query': query,
            'results': results,
            'total_results': len(results),
            'search_time': '0.023s',
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        print(f"Error in deep search: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Search service is temporarily unavailable'
        }), 500

@app.errorhandler(413)
def request_entity_too_large(error):
    """Handle file too large error"""
    return jsonify({
        'success': False,
        'error': 'File too large. Maximum file size is 16MB.'
    }), 413

@app.route('/api/process', methods=['POST'])
def process_message():
    """Main processing endpoint for chat, transcribe, and search"""
    try:
        # Get form data
        message = request.form.get('message', '').strip()
        mode = request.form.get('mode', 'chat')
        web_search = request.form.get('web_search', 'false').lower() == 'true'
        
        # Handle file upload
        uploaded_file = None
        file_path = None
        
        if 'file' in request.files:
            file = request.files['file']
            if file and file.filename != '' and allowed_file(file.filename):
                filename = secure_filename(file.filename)
                timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_')
                filename = timestamp + filename
                file_path = os.path.join(UPLOAD_FOLDER, filename)
                file.save(file_path)
                uploaded_file = filename
        
        # Validate input
        if not message and not uploaded_file:
            return jsonify({
                'success': False,
                'error': 'Please provide a message or upload a file'
            }), 400
        
        # Process with Groq API
        if mode == 'transcribe' and uploaded_file:
            # For transcription mode with audio file
            if not any(ext in uploaded_file.lower() for ext in ['mp3', 'wav', 'ogg', 'm4a', 'flac']):
                response = "I notice you've uploaded a file for transcription. Currently, I can help analyze the content or provide guidance about transcription. Please describe what you'd like to transcribe or ask me about the file."
            else:
                response = process_with_groq(
                    f"I have an audio file ({uploaded_file}) that needs transcription. {message}" if message else f"Please help me understand how to transcribe this audio file: {uploaded_file}",
                    file_path if uploaded_file and any(ext in uploaded_file.lower() for ext in ['jpg', 'jpeg', 'png', 'gif', 'webp']) else None,
                    mode,
                    web_search
                )
        else:
            # Regular processing
            response = process_with_groq(
                message,
                file_path if uploaded_file and any(ext in uploaded_file.lower() for ext in ['jpg', 'jpeg', 'png', 'gif', 'webp']) else None,
                mode,
                web_search
            )
        
        # Clean up uploaded file after processing (optional)
        # if file_path and os.path.exists(file_path):
        #     os.remove(file_path)
        
        return jsonify({
            'success': True,
            'response': response,
            'mode': mode,
            'web_search': web_search,
            'file_uploaded': uploaded_file is not None,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        print(f"Error processing message: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'An error occurred while processing your request'
        }), 500

@app.route('/api/status')
def api_status():
    """API health check endpoint"""
    return jsonify({
        'status': 'online',
        'services': {
            'chat': 'operational',
            'transcriber': 'operational',
            'deep_search': 'operational',
            'groq_api': 'operational'
        },
        'version': '2.0.0',
        'timestamp': datetime.now().isoformat()
    })

# Static files
@app.route('/styles.css')
def styles():
    return send_from_directory('.', 'styles.css')

@app.route('/home-styles.css')
def home_styles():
    return send_from_directory('.', 'home-styles.css')

@app.route('/script.js')
def script():
    return send_from_directory('.', 'script.js')

@app.route('/home-script.js')
def home_script():
    return send_from_directory('.', 'home-script.js')

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'success': False,
        'error': 'Endpoint not found'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        'success': False,
        'error': 'Internal server error'
    }), 500

if __name__ == '__main__':
    # Create templates directory if it doesn't exist
    if not os.path.exists('templates'):
        os.makedirs('templates')
    
    # Move index.html to templates folder for Flask
    if os.path.exists('index.html') and not os.path.exists('templates/index.html'):
        import shutil
        shutil.move('index.html', 'templates/index.html')
    
    print("🌱 Grass AI Landing Page Server")
    print("=" * 40)
    print("🚀 Starting Flask development server...")
    print("📡 Server will be available at: http://localhost:5000")
    print("🔥 Services available:")
    print("   • Chat Service: /api/chat")
    print("   • Transcriber: /api/transcribe")
    print("   • Deep Search: /api/search")
    print("   • Status Check: /api/status")
    print("=" * 40)
    
    app.run(host='0.0.0.0', port=5000, debug=True)
