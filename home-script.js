// Grass AI Home Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize home page functionality
    initHomePageFeatures();
    initChatInterface();
    initFileUpload();
    initNavbarSwitching();
    initInputField();
});

// Global variables
let currentMode = 'chat'; // chat, transcribe, search
let isFirstMessage = true;
let chatHistory = [];

// Initialize home page features
function initHomePageFeatures() {
    // Auto-resize textarea
    const messageInput = document.getElementById('message-input');
    messageInput.addEventListener('input', autoResizeTextarea);
    
    // Enter key to send (Shift+Enter for new line)
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Send button click
    document.getElementById('send-btn').addEventListener('click', sendMessage);
    
    // Web search toggle
    document.getElementById('web-search-btn').addEventListener('click', toggleWebSearch);
    
    // Focus input on page load
    setTimeout(() => {
        messageInput.focus();
    }, 500);
}

// Initialize chat interface
function initChatInterface() {
    // Initially center the input
    const inputContainer = document.getElementById('input-container');
    inputContainer.classList.add('centered');
}

// Initialize file upload functionality
function initFileUpload() {
    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('file-input');
    const filePreview = document.getElementById('file-preview');
    const removeFileBtn = document.getElementById('remove-file-btn');
    
    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', handleFileUpload);
    removeFileBtn.addEventListener('click', removeFile);
}

// Initialize navbar mode switching
function initNavbarSwitching() {
    const navLinks = document.querySelectorAll('.navbar .nav-link[data-section]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Update current mode
            currentMode = this.getAttribute('data-section');
            
            // Update placeholder text
            updateInputPlaceholder();
            
            // Update web search button visibility
            updateWebSearchVisibility();
        });
    });
}

// Initialize input field behavior
function initInputField() {
    const messageInput = document.getElementById('message-input');
    
    // Placeholder animation
    animatePlaceholder();
}

// Auto-resize textarea
function autoResizeTextarea() {
    const textarea = document.getElementById('message-input');
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
}

// Update input placeholder based on mode
function updateInputPlaceholder() {
    const messageInput = document.getElementById('message-input');
    const placeholders = {
        chat: 'Ask me anything... I can help with text, images, and more!',
        transcribe: 'Upload an audio file to transcribe it to text...',
        search: 'What would you like to search for?'
    };
    
    messageInput.placeholder = placeholders[currentMode];
}

// Update web search button visibility
function updateWebSearchVisibility() {
    const webSearchBtn = document.getElementById('web-search-btn');
    
    if (currentMode === 'search') {
        webSearchBtn.style.display = 'block';
        webSearchBtn.classList.add('active');
    } else {
        webSearchBtn.style.display = 'block'; // Keep visible but not active
        webSearchBtn.classList.remove('active');
    }
}

// Toggle web search
function toggleWebSearch() {
    const webSearchBtn = document.getElementById('web-search-btn');
    webSearchBtn.classList.toggle('active');
    
    // Add visual feedback
    if (webSearchBtn.classList.contains('active')) {
        webSearchBtn.style.background = 'rgba(0, 255, 136, 0.3)';
        webSearchBtn.title = 'Web Search: ON';
    } else {
        webSearchBtn.style.background = 'rgba(0, 255, 136, 0.1)';
        webSearchBtn.title = 'Web Search: OFF';
    }
}

// Handle file upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const filePreview = document.getElementById('file-preview');
    const previewImage = document.getElementById('preview-image');
    const previewFile = document.getElementById('preview-file');
    const fileName = document.querySelector('.file-name');
    
    // Show preview
    filePreview.style.display = 'block';
    
    // Check if it's an image
    if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImage.src = e.target.result;
            previewImage.style.display = 'block';
            previewFile.style.display = 'none';
        };
        reader.readAsDataURL(file);
    } else {
        // Show file icon
        previewImage.style.display = 'none';
        previewFile.style.display = 'flex';
        fileName.textContent = file.name;
    }
}

// Remove uploaded file
function removeFile() {
    const fileInput = document.getElementById('file-input');
    const filePreview = document.getElementById('file-preview');
    
    fileInput.value = '';
    filePreview.style.display = 'none';
}

// Send message
async function sendMessage() {
    const messageInput = document.getElementById('message-input');
    const text = messageInput.value.trim();
    const fileInput = document.getElementById('file-input');
    const file = fileInput.files[0];
    
    // Validate input
    if (!text && !file) {
        showNotification('Please enter a message or upload a file', 'error');
        return;
    }
    
    // Disable send button
    const sendBtn = document.getElementById('send-btn');
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    
    try {
        // Hide hero section on first message
        if (isFirstMessage) {
            hideHeroSection();
            isFirstMessage = false;
        }
        
        // Add user message to chat
        addMessageToChat('user', text, file);
        
        // Clear input
        messageInput.value = '';
        messageInput.style.height = 'auto';
        removeFile();
        
        // Show loading
        showLoading();
        
        // Prepare form data
        const formData = new FormData();
        formData.append('message', text);
        formData.append('mode', currentMode);
        formData.append('web_search', document.getElementById('web-search-btn').classList.contains('active'));
        
        if (file) {
            formData.append('file', file);
        }
        
        // Send to backend
        const response = await fetch('/api/process', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Add AI response to chat
            addMessageToChat('ai', result.response, null, result.image_analysis);
        } else {
            console.error('API Error:', result);
            showNotification(result.error || 'An error occurred', 'error');
        }
        
    } catch (error) {
        console.error('Error sending message:', error);
        showNotification('Network error. Please try again.', 'error');
    } finally {
        // Re-enable send button
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
        hideLoading();
        messageInput.focus();
    }
}

// Hide hero section and move input to bottom
function hideHeroSection() {
    const heroSection = document.getElementById('hero-section');
    const inputContainer = document.getElementById('input-container');
    
    // Animate hero section out
    heroSection.classList.add('hidden');
    
    // Move input to bottom
    setTimeout(() => {
        inputContainer.classList.remove('centered');
        heroSection.style.display = 'none';
    }, 800);
}

// Add message to chat
function addMessageToChat(sender, text, file = null, imageAnalysis = null) {
    if (!text && !file) return; // Don't add empty messages
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${sender}`;
    
    let messageContent = `
        <div class="message-content">
    `;
    
    // Add file if present (for user messages)
    if (file && sender === 'user') {
        if (file.type.startsWith('image/')) {
            const imageUrl = URL.createObjectURL(file);
            messageContent += `<img src="${imageUrl}" alt="Uploaded image" class="message-image">`;
        } else {
            messageContent += `
                <div class="message-file">
                    <i class="fas fa-file"></i>
                    <span>${file.name}</span>
                </div>
            `;
        }
    }
    
    // Add text content
    if (text) {
        messageContent += `<div class="message-text">${formatMessage(text)}</div>`;
    }
    
    // Add timestamp
    messageContent += `
            <div class="message-time">${getCurrentTime()}</div>
        </div>
    `;
    
    messageDiv.innerHTML = messageContent;
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Store in chat history
    chatHistory.push({
        sender,
        text,
        file: file ? file.name : null,
        timestamp: new Date()
    });
}

// Format message text (basic markdown support)
function formatMessage(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br>');
}

// Get current time
function getCurrentTime() {
    return new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

// Show loading overlay
function showLoading() {
    document.getElementById('loading-overlay').style.display = 'flex';
}

// Hide loading overlay
function hideLoading() {
    document.getElementById('loading-overlay').style.display = 'none';
}

// Animate placeholder text
function animatePlaceholder() {
    const messageInput = document.getElementById('message-input');
    const placeholders = [
        'Ask me anything...',
        'I can help with images too!',
        'Try uploading a file...',
        'What would you like to know?'
    ];
    
    let currentIndex = 0;
    
    setInterval(() => {
        if (!messageInput.value && document.activeElement !== messageInput) {
            currentIndex = (currentIndex + 1) % placeholders.length;
            messageInput.placeholder = placeholders[currentIndex];
        }
    }, 3000);
}

// Add some visual feedback for navbar switching
function initNavbarVisualFeedback() {
    const navLinks = document.querySelectorAll('.navbar .nav-link[data-section]');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Initialize visual feedback
initNavbarVisualFeedback();

// Add typing indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message message-ai typing-indicator';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Add typing dots animation
const typingDotsStyle = document.createElement('style');
typingDotsStyle.textContent = `
    .typing-dots {
        display: flex;
        gap: 4px;
        padding: 10px 0;
    }
    
    .typing-dots span {
        width: 8px;
        height: 8px;
        background: var(--primary-green);
        border-radius: 50%;
        animation: typingDots 1.4s infinite;
    }
    
    .typing-dots span:nth-child(2) {
        animation-delay: 0.2s;
    }
    
    .typing-dots span:nth-child(3) {
        animation-delay: 0.4s;
    }
    
    @keyframes typingDots {
        0%, 60%, 100% {
            transform: scale(1);
            opacity: 0.5;
        }
        30% {
            transform: scale(1.2);
            opacity: 1;
        }
    }
`;
document.head.appendChild(typingDotsStyle);

// Notification System (copied from main script.js)
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles for notification if not already added
    if (!document.querySelector('#notification-styles-home')) {
        const notificationStyles = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 10000;
                min-width: 300px;
                max-width: 400px;
                padding: 0;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                backdrop-filter: blur(10px);
                animation: slideInRight 0.3s ease-out;
                overflow: hidden;
            }
            
            .notification-success {
                background: linear-gradient(135deg, rgba(0, 255, 136, 0.9), rgba(0, 204, 106, 0.9));
                border: 1px solid rgba(0, 255, 136, 0.3);
            }
            
            .notification-error {
                background: linear-gradient(135deg, rgba(255, 68, 68, 0.9), rgba(204, 0, 0, 0.9));
                border: 1px solid rgba(255, 68, 68, 0.3);
            }
            
            .notification-info {
                background: linear-gradient(135deg, rgba(0, 123, 255, 0.9), rgba(0, 86, 179, 0.9));
                border: 1px solid rgba(0, 123, 255, 0.3);
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                padding: 15px 20px;
                color: white;
                font-weight: 500;
            }
            
            .notification-content i:first-child {
                margin-right: 10px;
                font-size: 1.2em;
            }
            
            .notification-content span {
                flex: 1;
                margin-right: 10px;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: white;
                cursor: pointer;
                padding: 5px;
                border-radius: 50%;
                transition: background 0.2s ease;
            }
            
            .notification-close:hover {
                background: rgba(255, 255, 255, 0.2);
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        
        const styleElement = document.createElement('style');
        styleElement.id = 'notification-styles-home';
        styleElement.textContent = notificationStyles;
        document.head.appendChild(styleElement);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}
