#!/usr/bin/env python3
"""
Installation script for Grass AI
This script helps install dependencies and check for common issues
"""

import subprocess
import sys
import os

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"🔄 {description}...")
    try:
        result = subprocess.run(command, shell=True, capture_output=True, text=True)
        if result.returncode == 0:
            print(f"✅ {description} - Success")
            return True
        else:
            print(f"❌ {description} - Error:")
            print(result.stderr)
            return False
    except Exception as e:
        print(f"❌ {description} - Exception: {e}")
        return False

def check_python():
    """Check Python version"""
    print(f"🐍 Python version: {sys.version}")
    if sys.version_info < (3, 7):
        print("❌ Python 3.7 or higher is required")
        return False
    print("✅ Python version is compatible")
    return True

def install_dependencies():
    """Install required dependencies"""
    print("\n📦 Installing Dependencies...")
    
    # Try different pip commands (Windows-friendly)
    pip_commands = [
        "py -m pip install -r requirements.txt",
        "python -m pip install -r requirements.txt", 
        "pip install -r requirements.txt", 
        "pip3 install -r requirements.txt"
    ]
    
    for cmd in pip_commands:
        if run_command(cmd, f"Installing with: {cmd}"):
            return True
    
    print("❌ Failed to install dependencies with all methods")
    print("💡 Try manually:")
    print("   py -m pip install flask groq werkzeug")
    return False

def check_imports():
    """Check if required modules can be imported"""
    print("\n🔍 Checking Imports...")
    
    modules = ['flask', 'groq', 'werkzeug']
    all_good = True
    
    for module in modules:
        try:
            __import__(module)
            print(f"✅ {module} - OK")
        except ImportError:
            print(f"❌ {module} - Not found")
            all_good = False
    
    return all_good

def check_directories():
    """Check if required directories exist"""
    print("\n📁 Checking Directories...")
    
    dirs = ['templates', 'uploads']
    for dir_name in dirs:
        if os.path.exists(dir_name):
            print(f"✅ {dir_name}/ - OK")
        else:
            print(f"❌ {dir_name}/ - Missing, creating...")
            os.makedirs(dir_name, exist_ok=True)

def check_files():
    """Check if required files exist"""
    print("\n📄 Checking Files...")
    
    required_files = [
        'app.py',
        'requirements.txt',
        'styles.css',
        'home-styles.css',
        'script.js',
        'home-script.js',
        'templates/index.html',
        'templates/home.html'
    ]
    
    all_files_exist = True
    for file_path in required_files:
        if os.path.exists(file_path):
            print(f"✅ {file_path} - OK")
        else:
            print(f"❌ {file_path} - Missing")
            all_files_exist = False
    
    return all_files_exist

def main():
    """Main installation process"""
    print("🌱 Grass AI Installation Script")
    print("=" * 50)
    
    # Check Python version
    if not check_python():
        sys.exit(1)
    
    # Check files
    if not check_files():
        print("\n❌ Some required files are missing. Please ensure all files are present.")
        sys.exit(1)
    
    # Check directories
    check_directories()
    
    # Install dependencies
    if not install_dependencies():
        print("\n❌ Failed to install dependencies. Please try manually:")
        print("pip install flask groq werkzeug")
        sys.exit(1)
    
    # Check imports
    if not check_imports():
        print("\n❌ Some modules could not be imported. Try reinstalling:")
        print("pip install --upgrade flask groq werkzeug")
        sys.exit(1)
    
    print("\n🎉 Installation Complete!")
    print("=" * 50)
    print("✅ All dependencies installed successfully")
    print("✅ All files are present")
    print("✅ All modules can be imported")
    print("\n🚀 Ready to start!")
    print("Run: python app.py")
    print("Then visit: http://localhost:5000")

if __name__ == "__main__":
    main()
