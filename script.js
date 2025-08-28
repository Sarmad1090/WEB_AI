// Grass AI Landing Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations and interactions
    initParticleSystem();
    initScrollAnimations();
    initSmoothScrolling();
    initNavbarEffects();
    initTypingEffect();
    initContactForm();
    initServiceCardAnimations();
    init3DTextEffects();
});

// Particle System for Hero Section
function initParticleSystem() {
    const particlesContainer = document.querySelector('.hero-particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 1}px;
        height: ${Math.random() * 4 + 1}px;
        background: #00ff88;
        border-radius: 50%;
        pointer-events: none;
        opacity: ${Math.random() * 0.8 + 0.2};
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        box-shadow: 0 0 10px #00ff88;
        animation: float${index % 3 + 1} ${Math.random() * 10 + 10}s linear infinite;
        animation-delay: ${Math.random() * 5}s;
    `;
    
    container.appendChild(particle);
}

// Add floating animations for particles
const style = document.createElement('style');
style.textContent = `
    @keyframes float1 {
        0% { transform: translateY(100vh) translateX(0px) rotate(0deg); }
        100% { transform: translateY(-100px) translateX(50px) rotate(360deg); }
    }
    @keyframes float2 {
        0% { transform: translateY(100vh) translateX(0px) rotate(0deg); }
        100% { transform: translateY(-100px) translateX(-30px) rotate(-360deg); }
    }
    @keyframes float3 {
        0% { transform: translateY(100vh) translateX(0px) rotate(0deg); }
        100% { transform: translateY(-100px) translateX(20px) rotate(180deg); }
    }
`;
document.head.appendChild(style);

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate service cards with stagger
                if (entry.target.classList.contains('service-card')) {
                    const cards = document.querySelectorAll('.service-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animation = `slideUpStagger 0.8s ease-out forwards`;
                        }, index * 200);
                    });
                }
                
                // Animate stats with counter effect
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.service-card, .about-visual, .stat-number, .contact-form').forEach(el => {
        observer.observe(el);
    });
}

// Counter Animation for Stats
function animateCounter(element) {
    const target = element.textContent;
    const isPercentage = target.includes('%');
    const isTime = target.includes('/');
    let endValue;
    
    if (isPercentage) {
        endValue = parseFloat(target);
    } else if (isTime) {
        return; // Skip animation for 24/7
    } else {
        endValue = parseFloat(target.replace(/[^\d.]/g, ''));
    }
    
    let startValue = 0;
    const duration = 2000; // 2 seconds
    const increment = endValue / (duration / 16); // 60fps
    
    const counter = setInterval(() => {
        startValue += increment;
        if (startValue >= endValue) {
            startValue = endValue;
            clearInterval(counter);
        }
        
        if (target.includes('M+')) {
            element.textContent = Math.floor(startValue) + 'M+';
        } else if (isPercentage) {
            element.textContent = startValue.toFixed(1) + '%';
        } else {
            element.textContent = Math.floor(startValue);
        }
    }, 16);
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar Effects
function initNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Change navbar opacity based on scroll
        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
            navbar.style.borderBottomColor = 'rgba(0, 255, 136, 0.3)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            navbar.style.borderBottomColor = 'rgba(0, 255, 136, 0.1)';
        }
        
        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 500) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Typing Effect for Hero Subtitle
function initTypingEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    const text = subtitle.textContent;
    subtitle.textContent = '';
    
    let index = 0;
    const typeWriter = () => {
        if (index < text.length) {
            subtitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        } else {
            // Add blinking cursor
            subtitle.innerHTML += '<span class="cursor">|</span>';
            // Add cursor blinking animation
            const cursorStyle = document.createElement('style');
            cursorStyle.textContent = `
                .cursor {
                    animation: blink 1s infinite;
                }
                @keyframes blink {
                    0%, 50% { opacity: 1; }
                    51%, 100% { opacity: 0; }
                }
            `;
            document.head.appendChild(cursorStyle);
        }
    };
    
    // Start typing effect after a delay
    setTimeout(typeWriter, 2000);
}

// Contact Form
function initContactForm() {
    const form = document.querySelector('.contact-form');
    const inputs = form.querySelectorAll('input, textarea');
    
    // Add floating label effect
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Add glow effect on focus
        input.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.3)';
        });
        
        input.addEventListener('blur', function() {
            this.style.boxShadow = 'none';
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.innerHTML;
        
        // Get form data
        const formData = new FormData(form);
        const data = {
            name: form.querySelector('input[placeholder="Your Name"]').value,
            email: form.querySelector('input[placeholder="Your Email"]').value,
            subject: form.querySelector('input[placeholder="Subject"]').value,
            message: form.querySelector('textarea[placeholder="Your Message"]').value
        };
        
        // Loading state
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        button.disabled = true;
        
        // Submit to API
        fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                button.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                button.style.background = 'linear-gradient(45deg, #00ff88, #00cc6a)';
                
                // Show success message
                showNotification('Thank you! Your message has been sent successfully.', 'success');
            } else {
                button.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error';
                button.style.background = 'linear-gradient(45deg, #ff4444, #cc0000)';
                
                // Show error message
                showNotification(result.error || 'Failed to send message. Please try again.', 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            button.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error';
            button.style.background = 'linear-gradient(45deg, #ff4444, #cc0000)';
            
            // Show error message
            showNotification('Network error. Please check your connection and try again.', 'error');
        })
        .finally(() => {
            // Reset form after delay
            setTimeout(() => {
                form.reset();
                button.innerHTML = originalText;
                button.disabled = false;
                button.style.background = '';
            }, 3000);
        });
    });
}

// Service Card Animations
function initServiceCardAnimations() {
    const cards = document.querySelectorAll('.service-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add tilt effect
            this.style.transform = 'translateY(-10px) rotateX(5deg) rotateY(5deg)';
            
            // Animate icon
            const icon = this.querySelector('.service-icon');
            icon.style.transform = 'scale(1.1) rotate(360deg)';
            icon.style.transition = 'transform 0.6s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
            
            const icon = this.querySelector('.service-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
        
        // Add click ripple effect
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: rgba(0, 255, 136, 0.6);
                border-radius: 50%;
                transform: scale(0);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(20);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
}

// 3D Text Effects
function init3DTextEffects() {
    const text3D = document.querySelectorAll('.text-3d');
    
    // Mouse movement effect
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        text3D.forEach(text => {
            const rotateX = (mouseY - 0.5) * 30;
            const rotateY = (mouseX - 0.5) * -30;
            
            text.style.transform = `rotateX(${15 + rotateX}deg) rotateY(${-5 + rotateY}deg)`;
        });
    });
    
    // Add glitch effect on hover
    text3D.forEach(text => {
        text.addEventListener('mouseenter', function() {
            this.classList.add('glitch');
            
            // Remove glitch after animation
            setTimeout(() => {
                this.classList.remove('glitch');
            }, 500);
        });
    });
    
    // Add glitch animation
    const glitchStyle = document.createElement('style');
    glitchStyle.textContent = `
        .glitch {
            animation: glitch 0.5s ease-in-out;
        }
        
        @keyframes glitch {
            0% { transform: rotateX(15deg) rotateY(-5deg) translateX(0); }
            10% { transform: rotateX(15deg) rotateY(-5deg) translateX(-2px); }
            20% { transform: rotateX(15deg) rotateY(-5deg) translateX(2px); }
            30% { transform: rotateX(15deg) rotateY(-5deg) translateX(-2px); }
            40% { transform: rotateX(15deg) rotateY(-5deg) translateX(2px); }
            50% { transform: rotateX(15deg) rotateY(-5deg) translateX(-2px); }
            60% { transform: rotateX(15deg) rotateY(-5deg) translateX(2px); }
            70% { transform: rotateX(15deg) rotateY(-5deg) translateX(-2px); }
            80% { transform: rotateX(15deg) rotateY(-5deg) translateX(2px); }
            90% { transform: rotateX(15deg) rotateY(-5deg) translateX(-2px); }
            100% { transform: rotateX(15deg) rotateY(-5deg) translateX(0); }
        }
    `;
    document.head.appendChild(glitchStyle);
}

// Parallax Effect for Background
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Trigger hero animations
    setTimeout(() => {
        document.querySelector('.hero-title').style.opacity = '1';
        document.querySelector('.hero-title').style.animation = 'none';
        document.querySelectorAll('.text-3d').forEach(text => {
            text.style.animation = 'float3d 6s ease-in-out infinite';
        });
    }, 500);
});

// Add scroll-triggered animations styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    @keyframes slideUpStagger {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .service-card,
    .about-visual,
    .contact-form {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s ease-out;
    }
    
    .loaded {
        overflow-x: hidden;
    }
    
    .navbar {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(animationStyles);

// Notification System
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
    
    // Add styles for notification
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
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'notification-styles';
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
