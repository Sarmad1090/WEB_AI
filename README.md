# 🌱 Grass AI - Advanced AI Solutions

A beautiful, modern landing page for Grass AI featuring stunning 3D animations, black and green gradients, and comprehensive AI services.

## ✨ Features

- **Beautiful 3D Animated Text** - Eye-catching hero section with floating 3D text effects
- **Modern Design** - Sleek black and green gradient theme with smooth animations
- **Responsive Layout** - Built with Bootstrap for perfect display on all devices
- **Interactive Animations** - Particle systems, hover effects, and scroll-triggered animations
- **AI Services Showcase** - Professional presentation of Chat, Transcriber, and Deep Search services
- **Flask Backend** - Ready-to-use API endpoints for all services

## 🚀 Services

### 1. Chat Service
- Natural Language Processing
- Context-Aware Responses
- Multi-Language Support
- 24/7 Availability

### 2. Transcriber
- Real-time Transcription
- 99% Accuracy Rate
- Multiple Audio Formats
- Speaker Recognition

### 3. Deep Search
- Semantic Understanding
- Instant Results
- Advanced Filtering
- Cross-Platform Integration

## 🛠️ Installation & Setup

### Prerequisites
- Python 3.7 or higher
- pip package manager
- Groq API access (API key included)

### Installation Steps

1. **Clone or download the project files**
   ```bash
   # Navigate to the project directory
   cd grass-ai-landing
   ```

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the Flask application**
   ```bash
   python app.py
   ```

4. **Access the website**
   - **Landing Page**: `http://localhost:5000` - Beautiful marketing page
   - **Chat Interface**: `http://localhost:5000/home` - Interactive AI chat with file upload

## 📁 Project Structure

```
grass-ai-landing/
│
├── app.py                 # Flask backend with Groq AI integration
├── requirements.txt       # Python dependencies (Flask, Groq)
├── styles.css            # Main stylesheet with 3D animations
├── home-styles.css       # Chat interface specific styles
├── script.js             # Landing page JavaScript
├── home-script.js        # Chat interface JavaScript
├── demo_api.py           # API testing script
├── script.py             # Original Groq integration script
├── uploads/              # Directory for uploaded files
├── templates/
│   ├── index.html        # Landing page template
│   └── home.html         # Chat interface template
└── README.md             # This file
```

## 🎨 Customization

### Colors & Theme
The color scheme is defined in CSS variables in `styles.css`:
- `--primary-green`: #00ff88
- `--secondary-green`: #00cc6a
- `--dark-green`: #003322
- `--black`: #000000

### Animations
All animations are customizable in `styles.css` and `script.js`:
- 3D text effects
- Particle systems
- Scroll animations
- Hover effects

## 🔧 API Endpoints

The Flask backend provides the following API endpoints:

**New AI-Powered Endpoints:**
- `POST /api/process` - **Main AI processing endpoint** (chat, transcribe, search with file upload)
- `GET /home` - Chat interface page

**Legacy Endpoints:**
- `POST /api/contact` - Handle contact form submissions
- `POST /api/chat` - Chat service API (demo)
- `POST /api/transcribe` - Audio transcription service (demo)
- `POST /api/search` - Deep search functionality (demo)
- `GET /api/status` - Service health check

**Main Features:**
- **Real AI Integration** - Powered by Groq API with Llama models
- **Image Analysis** - Upload images for AI analysis
- **File Upload Support** - Images, audio, documents
- **Three Modes** - Chat, Transcribe, Deep Search
- **Web Search Integration** - Enhanced search capabilities

## 🌟 Features Highlights

- **3D Text Animation**: Dynamic floating text with mouse interaction
- **Particle System**: Animated background particles for visual appeal
- **Smooth Scrolling**: Seamless navigation between sections
- **Responsive Design**: Perfect display on desktop, tablet, and mobile
- **Interactive Cards**: Hover effects and animations on service cards
- **Contact Form**: Fully functional with validation and feedback
- **Performance Optimized**: Efficient animations and loading

## 🚀 Deployment

For production deployment:

1. Set `DEBUG = False` in `app.py`
2. Use a production WSGI server like Gunicorn
3. Configure environment variables for secrets
4. Set up SSL certificate for HTTPS

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 👨‍💻 Development

The project uses:
- **Frontend**: HTML5, CSS3, JavaScript, Bootstrap 5
- **Backend**: Python Flask
- **Animations**: CSS animations and JavaScript
- **Icons**: Font Awesome
- **Fonts**: System fonts for optimal performance

## 📄 License

© 2025 Made by **Grass AI Productions**. All rights reserved.

---

**Happy coding! 🌱💚**
