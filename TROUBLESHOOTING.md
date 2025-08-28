# 🔧 Troubleshooting Guide - Grass AI

## Common Issues and Solutions

### 🐍 Installation Issues

#### Issue: "ModuleNotFoundError: No module named 'groq'"
**Solution:**
```bash
pip install groq
# or
pip install -r requirements.txt
```

#### Issue: "python is not recognized"
**Solutions:**
- Use `py` instead of `python` on Windows
- Use `python3` on Mac/Linux
- Add Python to your PATH environment variable

#### Issue: "pip is not recognized"
**Solutions:**
```bash
# Windows
python -m pip install -r requirements.txt
py -m pip install -r requirements.txt

# Mac/Linux
python3 -m pip install -r requirements.txt
```

### 🌐 Server Issues

#### Issue: Server won't start
**Check:**
1. All dependencies installed: `pip list | grep -E "(flask|groq|werkzeug)"`
2. No other process using port 5000: `netstat -an | findstr :5000`
3. All required files present

**Solutions:**
```bash
# Kill process on port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -ti:5000 | xargs kill

# Change port (in app.py)
app.run(host='0.0.0.0', port=5001, debug=True)
```

#### Issue: "Address already in use"
**Solution:**
```bash
# Find and kill the process
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
sudo lsof -ti:5000 | xargs kill -9
```

### 🤖 AI/Groq Issues

#### Issue: "AI service is currently unavailable"
**Causes & Solutions:**
1. **Invalid API Key**
   - Check if the Groq API key is correct
   - Set environment variable: `export GROQ_API_KEY="your_key"`

2. **Network Issues**
   - Check internet connection
   - Check if Groq API is accessible

3. **Model Issues**
   - Try different model name in `app.py`
   - Check Groq documentation for available models

#### Issue: AI responses are slow
**Solutions:**
- Use a smaller model (change in `app.py`)
- Reduce `max_tokens` parameter
- Check internet speed

### 📁 File Upload Issues

#### Issue: "File too large"
**Solution:**
- Files must be under 16MB
- Compress images/audio before uploading
- Change limit in `app.py`: `app.config['MAX_CONTENT_LENGTH']`

#### Issue: File not uploading
**Check:**
1. File type is supported (images, audio, documents)
2. File size is under 16MB
3. `uploads/` directory exists and is writable

### 🎨 UI/Frontend Issues

#### Issue: Styles not loading
**Solutions:**
1. Clear browser cache (Ctrl+F5)
2. Check if CSS files exist:
   - `styles.css`
   - `home-styles.css`
3. Check browser console for errors

#### Issue: JavaScript errors
**Solutions:**
1. Open browser developer tools (F12)
2. Check Console tab for errors
3. Ensure all script files are loaded:
   - `script.js`
   - `home-script.js`

#### Issue: Animations not working
**Solutions:**
1. Update to a modern browser
2. Enable JavaScript
3. Check browser compatibility (Chrome, Firefox, Safari, Edge)

### 📱 Mobile Issues

#### Issue: Layout broken on mobile
**Solutions:**
1. Use latest browser version
2. Clear mobile browser cache
3. Check viewport meta tag in HTML

#### Issue: Input field too small on mobile
**This is expected** - the web search button is hidden on mobile to save space.

### 🔍 API Testing

#### Issue: Demo script fails
**Solutions:**
1. Ensure server is running: `python app.py`
2. Install requests: `pip install requests`
3. Check API endpoints manually:
   ```bash
   curl http://localhost:5000/api/status
   ```

### 🚀 Performance Issues

#### Issue: Slow page loading
**Solutions:**
1. Use local internet connection
2. Disable browser extensions
3. Clear browser cache
4. Check server logs for errors

#### Issue: High memory usage
**Solutions:**
1. Restart the Flask server
2. Clear uploaded files from `uploads/` directory
3. Reduce image sizes before uploading

## 🛠️ Debug Mode

### Enable Debug Logging
Add to `app.py`:
```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

### Browser Debug
1. Open Developer Tools (F12)
2. Check Console for JavaScript errors
3. Check Network tab for failed requests
4. Check Elements tab for CSS issues

## 📞 Getting Help

### Before Asking for Help:
1. ✅ Run the installation script: `python install.py`
2. ✅ Check this troubleshooting guide
3. ✅ Test with the demo script: `python demo_api.py`
4. ✅ Check browser console for errors
5. ✅ Try in a different browser

### Provide This Information:
- Operating system (Windows/Mac/Linux)
- Python version: `python --version`
- Browser and version
- Error messages (full text)
- Steps to reproduce the issue

### Quick Health Check:
```bash
# Run this to check everything
python install.py
python demo_api.py
```

---

**Most issues are resolved by:**
1. Installing dependencies: `pip install -r requirements.txt`
2. Restarting the server: `python app.py`
3. Clearing browser cache: `Ctrl+F5`

**Happy debugging! 🐛➡️✨**
