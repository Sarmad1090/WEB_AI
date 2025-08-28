# 🚀 Quick Setup Guide - Grass AI Landing Page

Follow these simple steps to get your beautiful Grass AI landing page up and running!

## 📋 Prerequisites

- **Python 3.7+** installed on your system
- **pip** package manager (comes with Python)
- A modern web browser (Chrome, Firefox, Safari, Edge)

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 2: Start the Server
```bash
python app.py
```

### Step 3: View Your Website
- **Landing Page**: **http://localhost:5000** - Beautiful marketing page
- **AI Chat Interface**: **http://localhost:5000/home** - Interactive AI with file upload

That's it! 🎉

## 🖥️ What You'll See

**Landing Page (/)**
- **Beautiful 3D Animated Title** - "GRASS AI" with stunning floating effects
- **Black & Green Gradient Theme** - Modern, professional design
- **Interactive Animations** - Particle systems, hover effects, smooth scrolling
- **Service Showcase** - Chat, Transcriber, Deep Search
- **Fully Functional Contact Form** - Connected to Flask backend

**AI Chat Interface (/home)**
- **"Learn with Us" Hero Section** - Beautiful 3D animated title
- **Three-Mode Navigation** - Chat, Transcribe, Deep Search
- **Large Input Field** - Center-positioned with modern design
- **File Upload Support** - Images, audio, documents with preview
- **Web Search Toggle** - Enhanced search capabilities
- **Real AI Responses** - Powered by Groq API with Llama models
- **Responsive Chat Interface** - Messages appear after first query

## 🧪 Test the API

Run the demo script to test all API endpoints:
```bash
python demo_api.py
```

## 🛠️ Customization

### Change Colors
Edit `styles.css` - look for CSS variables at the top:
```css
:root {
    --primary-green: #00ff88;    /* Main green color */
    --secondary-green: #00cc6a;  /* Secondary green */
    --dark-green: #003322;       /* Dark green accent */
}
```

### Modify Services
Edit `templates/index.html` - find the services section and update:
- Service titles
- Service descriptions
- Service features
- Service icons

### Update Company Info
- **Company Name**: Search for "Grass AI" in HTML and replace
- **Footer**: Edit the footer section in `templates/index.html`
- **Contact Info**: Update contact form and API endpoints

## 📁 File Structure Explained

```
📦 grass-ai-landing/
├── 🐍 app.py              # Flask backend server
├── 📋 requirements.txt    # Python dependencies  
├── 🎨 styles.css         # All styles & animations
├── ⚡ script.js          # JavaScript interactions
├── 📧 demo_api.py        # API testing script
├── 📚 README.md          # Detailed documentation
├── 🚀 SETUP.md           # This setup guide
└── 📁 templates/
    └── 🌐 index.html     # Main webpage
```

## 🔧 Troubleshooting

### Port Already in Use?
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Kill process on port 5000 (Mac/Linux)
lsof -ti:5000 | xargs kill
```

### Python Not Found?
- Install Python from [python.org](https://python.org)
- Make sure to check "Add to PATH" during installation

### pip Not Working?
```bash
# Try python -m pip instead
python -m pip install -r requirements.txt
```

### Flask Not Starting?
- Check if requirements.txt dependencies are installed
- Ensure you're in the correct directory
- Try running with: `python -m flask run`

## 🌟 Features Overview

✅ **3D Text Animations** - GPU-accelerated CSS animations  
✅ **Particle System** - Dynamic background particles  
✅ **Smooth Scrolling** - Seamless navigation  
✅ **Responsive Design** - Mobile-first approach  
✅ **API Integration** - Real Flask backend  
✅ **Contact Form** - Form validation & submission  
✅ **Service Cards** - Interactive hover effects  
✅ **Modern UI** - Black/green gradient theme  
✅ **Cross-browser** - Works on all major browsers  
✅ **Fast Loading** - Optimized assets & code  

## 🎯 Next Steps

1. **Customize** the content for your needs
2. **Deploy** to a cloud service (Heroku, DigitalOcean, AWS)
3. **Add** real AI functionality to the API endpoints
4. **Connect** to a database for storing contact form submissions
5. **Implement** user authentication if needed

## 💡 Pro Tips

- The 3D text responds to mouse movement - try moving your cursor around!
- All animations are CSS-based for optimal performance
- The particle system is lightweight and won't slow down your site
- Contact form has real-time validation and beautiful feedback
- All API endpoints return JSON for easy integration

## 📞 Need Help?

- Check the detailed `README.md` for more information
- Test API endpoints with `demo_api.py`
- All code is commented for easy understanding
- Open browser developer tools to see console logs

---

**Enjoy your beautiful Grass AI landing page! 🌱💚**
