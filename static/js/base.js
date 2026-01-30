// INNOVENGERS - Base JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all base functionality
    initThemeSwitcher();
    initFlashMessages();
    initChatbot();
    initVideoBackgrounds();
    initScrollEffects();
    initTooltips();
    initDropdowns();
    
    // Apply saved theme immediately on page load
    applySavedTheme();
    
    // Debug video loading
    setTimeout(() => {
        debugVideoStatus();
    }, 2000);
});

// Function to switch logos based on theme
function switchLogo(theme) {
    const airLogo = document.querySelector('.logo-air');
    const waterLogo = document.querySelector('.logo-water');
    
    if (airLogo && waterLogo) {
        if (theme === 'water') {
            console.log('🔄 Switching to water logo');
            airLogo.classList.remove('active');
            waterLogo.classList.add('active');
        } else {
            console.log('🔄 Switching to air logo');
            waterLogo.classList.remove('active');
            airLogo.classList.add('active');
        }
    }
}

// Function to apply saved theme on page load
function applySavedTheme() {
    const savedTheme = localStorage.getItem('innovengers-theme');
    const body = document.body;
    const airBtn = document.getElementById('airBtn');
    const waterBtn = document.getElementById('waterBtn');
    
    if (savedTheme === 'water') {
        body.classList.remove('air-theme');
        body.classList.add('water-theme');
        if (waterBtn) waterBtn.classList.add('active');
        if (airBtn) airBtn.classList.remove('active');
        switchLogo('water');
        updateNavigationForTheme('water');
        updateContentForTheme('water');
    } else {
        body.classList.remove('water-theme');
        body.classList.add('air-theme');
        if (airBtn) airBtn.classList.add('active');
        if (waterBtn) waterBtn.classList.remove('active');
        switchLogo('air');
        updateNavigationForTheme('air');
        updateContentForTheme('air');
    }
}

// Function to update content visibility based on theme
function updateContentForTheme(theme) {
    // Update stat cards
    const airCards = document.querySelectorAll('.stat-card.air-theme');
    const waterCards = document.querySelectorAll('.stat-card.water-theme');
    
    if (theme === 'water') {
        airCards.forEach(card => card.style.display = 'none');
        waterCards.forEach(card => card.style.display = 'flex');
    } else {
        airCards.forEach(card => card.style.display = 'flex');
        waterCards.forEach(card => card.style.display = 'none');
    }
    
    // Update featured cards
    const airFeatured = document.querySelectorAll('.featured-card.air-theme');
    const waterFeatured = document.querySelectorAll('.featured-card.water-theme');
    
    if (theme === 'water') {
        airFeatured.forEach(card => card.style.display = 'none');
        waterFeatured.forEach(card => card.style.display = 'block');
    } else {
        airFeatured.forEach(card => card.style.display = 'block');
        waterFeatured.forEach(card => card.style.display = 'none');
    }
    
    // Update task filter buttons
    const airFilters = document.querySelectorAll('.air-theme-filter');
    const waterFilters = document.querySelectorAll('.water-theme-filter');
    
    if (theme === 'water') {
        airFilters.forEach(filter => filter.style.display = 'none');
        waterFilters.forEach(filter => filter.style.display = 'inline-block');
    } else {
        airFilters.forEach(filter => filter.style.display = 'inline-block');
        waterFilters.forEach(filter => filter.style.display = 'none');
    }
    
    // Update CSS custom properties
    if (theme === 'water') {
        document.documentElement.style.setProperty('--theme-primary', 'var(--water-blue)');
        document.documentElement.style.setProperty('--theme-secondary', 'var(--primary-blue)');
        document.documentElement.style.setProperty('--theme-accent', 'var(--light-blue)');
        document.documentElement.style.setProperty('--theme-overlay', 'rgba(0, 96, 100, 0.3)');
        document.documentElement.style.setProperty('--theme-text-primary', 'var(--primary-blue)');
        document.documentElement.style.setProperty('--theme-text-secondary', 'var(--light-blue)');
        document.documentElement.style.setProperty('--theme-gradient-start', 'var(--light-blue)');
        document.documentElement.style.setProperty('--theme-gradient-end', 'var(--sky-blue)');
    } else {
        document.documentElement.style.setProperty('--theme-primary', 'var(--nature-green)');
        document.documentElement.style.setProperty('--theme-secondary', 'var(--dark-green)');
        document.documentElement.style.setProperty('--theme-accent', 'var(--primary-green)');
        document.documentElement.style.setProperty('--theme-overlay', 'rgba(46, 125, 50, 0.3)');
        document.documentElement.style.setProperty('--theme-text-primary', 'var(--nature-green)');
        document.documentElement.style.setProperty('--theme-text-secondary', 'var(--dark-green)');
        document.documentElement.style.setProperty('--theme-gradient-start', 'var(--dark-green)');
        document.documentElement.style.setProperty('--theme-gradient-end', 'var(--light-green)');
    }
}

// Function to update navigation links based on theme (moved outside initThemeSwitcher)
function updateNavigationForTheme(theme) {
    const environmentDataMenu = document.getElementById('environment-data-menu');
    const newsAwarenessMenu = document.getElementById('news-awareness-menu');
    
    if (environmentDataMenu) {
        if (theme === 'water') {
            environmentDataMenu.innerHTML = `
                <a href="/water-quality">💧 Water Quality</a>
            `;
        } else {
            environmentDataMenu.innerHTML = `
                <a href="/air-pollution">🌬️ Air Pollution</a>
            `;
        }
    }
    
    if (newsAwarenessMenu) {
        if (theme === 'water') {
            newsAwarenessMenu.innerHTML = `
                <a href="/news">📰 All Environmental News</a>
                <a href="/news?theme=water">💧 Water Pollution News</a>
                <a href="/news#positive">✨ Success Stories</a>
                <a href="/news#government">🏛️ Government Initiatives</a>
            `;
        } else {
            newsAwarenessMenu.innerHTML = `
                <a href="/news">📰 All Environmental News</a>
                <a href="/news?theme=air">🌬️ Air Pollution News</a>
                <a href="/news#positive">✨ Success Stories</a>
                <a href="/news#government">🏛️ Government Initiatives</a>
            `;
        }
    }
}

// Debug function to check video status
function debugVideoStatus() {
    const airVideo = document.getElementById('airVideo');
    const waterVideo = document.getElementById('waterVideo');
    
    console.log('=== VIDEO DEBUG INFO ===');
    console.log('Air video:', {
        element: airVideo,
        src: airVideo?.querySelector('source')?.src,
        readyState: airVideo?.readyState,
        networkState: airVideo?.networkState,
        error: airVideo?.error,
        currentTime: airVideo?.currentTime,
        duration: airVideo?.duration
    });
    
    console.log('Water video:', {
        element: waterVideo,
        src: waterVideo?.querySelector('source')?.src,
        readyState: waterVideo?.readyState,
        networkState: waterVideo?.networkState,
        error: waterVideo?.error,
        currentTime: waterVideo?.currentTime,
        duration: waterVideo?.duration
    });
    
    // Test direct video URLs
    if (airVideo) {
        const airSrc = airVideo.querySelector('source')?.src;
        console.log('Testing air video URL:', airSrc);
        fetch(airSrc, { method: 'HEAD' })
            .then(response => {
                console.log('Air video URL response:', response.status, response.statusText);
            })
            .catch(error => {
                console.error('Air video URL error:', error);
            });
    }
    
    if (waterVideo) {
        const waterSrc = waterVideo.querySelector('source')?.src;
        console.log('Testing water video URL:', waterSrc);
        fetch(waterSrc, { method: 'HEAD' })
            .then(response => {
                console.log('Water video URL response:', response.status, response.statusText);
            })
            .catch(error => {
                console.error('Water video URL error:', error);
            });
    }
}

// Theme Switcher Functionality
function initThemeSwitcher() {
    const airBtn = document.getElementById('airBtn');
    const waterBtn = document.getElementById('waterBtn');
    const airVideo = document.getElementById('airVideo');
    const waterVideo = document.getElementById('waterVideo');
    const heroQuote = document.getElementById('heroQuote');
    const heroAuthor = document.getElementById('heroAuthor');
    const body = document.body;

    // Air theme quotes
    const airQuotes = [
        {
            quote: "The Earth is what we all have in common.",
            author: "— Wendell Berry"
        },
        {
            quote: "The environment is where we all meet; where we all have a mutual interest.",
            author: "— Lady Bird Johnson"
        },
        {
            quote: "What we are doing to the forests of the world is but a mirror reflection of what we are doing to ourselves.",
            author: "— Mahatma Gandhi"
        },
        {
            quote: "In every walk with nature, one receives far more than they seek.",
            author: "— John Muir"
        }
    ];

    // Water theme quotes
    const waterQuotes = [
        {
            quote: "When the well is dry, we know the worth of water.",
            author: "— Benjamin Franklin"
        },
        {
            quote: "Water is life's matter and matrix, mother and medium.",
            author: "— Albert Szent-Gyorgyi"
        },
        {
            quote: "Thousands have lived without love, not one without water.",
            author: "— W. H. Auden"
        },
        {
            quote: "Water is the driving force of all nature.",
            author: "— Leonardo da Vinci"
        }
    ];

    let currentAirQuote = 0;
    let currentWaterQuote = 0;

    function switchToAir() {
        console.log('🌿 Switching to Air/Green theme');
        airBtn.classList.add('active');
        waterBtn.classList.remove('active');
        body.classList.remove('water-theme');
        body.classList.add('air-theme');
        
        // Save theme preference
        localStorage.setItem('innovengers-theme', 'air');
        
        // Switch logos
        switchLogo('air');
        
        // Update content and navigation
        updateContentForTheme('air');
        updateNavigationForTheme('air');
        
        // Dispatch theme change event
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: 'air' } }));
        
        // Handle videos with full opacity
        if (airVideo && waterVideo) {
            console.log('🎬 Playing air video, pausing water video');
            
            // Show air video at full opacity
            airVideo.classList.add('active');
            airVideo.style.opacity = '1'; // Full opacity
            airVideo.style.display = 'block';
            
            // Hide water video
            waterVideo.classList.remove('active');
            waterVideo.style.opacity = '0';
            waterVideo.pause();
            
            // Play air video
            airVideo.currentTime = 0;
            airVideo.play().then(() => {
                console.log('✅ Air video playing successfully');
            }).catch((error) => {
                console.log('⚠️ Air video play failed:', error);
            });
        }

        // Update quotes
        if (heroQuote && heroAuthor) {
            const quote = airQuotes[currentAirQuote];
            heroQuote.textContent = `"${quote.quote}"`;
            heroAuthor.textContent = quote.author;
            currentAirQuote = (currentAirQuote + 1) % airQuotes.length;
        }
    }

    function switchToWater() {
        console.log('💧 Switching to Water/Blue theme');
        waterBtn.classList.add('active');
        airBtn.classList.remove('active');
        body.classList.remove('air-theme');
        body.classList.add('water-theme');
        
        // Save theme preference
        localStorage.setItem('innovengers-theme', 'water');
        
        // Switch logos
        switchLogo('water');
        
        // Update content and navigation
        updateContentForTheme('water');
        updateNavigationForTheme('water');
        
        // Dispatch theme change event
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: 'water' } }));
        
        // Handle videos with full opacity
        if (airVideo && waterVideo) {
            console.log('🎬 Playing water video, pausing air video');
            
            // Show water video at full opacity
            waterVideo.classList.add('active');
            waterVideo.style.opacity = '1'; // Full opacity
            waterVideo.style.display = 'block';
            
            // Hide air video
            airVideo.classList.remove('active');
            airVideo.style.opacity = '0';
            airVideo.pause();
            
            // Play water video
            waterVideo.currentTime = 0;
            waterVideo.play().then(() => {
                console.log('✅ Water video playing successfully');
            }).catch((error) => {
                console.log('⚠️ Water video play failed:', error);
            });
        }

        // Update quotes
        if (heroQuote && heroAuthor) {
            const quote = waterQuotes[currentWaterQuote];
            heroQuote.textContent = `"${quote.quote}"`;
            heroAuthor.textContent = quote.author;
            currentWaterQuote = (currentWaterQuote + 1) % waterQuotes.length;
        }
    }

    if (airBtn && waterBtn) {
        airBtn.addEventListener('click', switchToAir);
        waterBtn.addEventListener('click', switchToWater);
    }

    // Check for saved theme preference and apply it
    const savedTheme = localStorage.getItem('innovengers-theme');
    if (savedTheme === 'water') {
        switchToWater();
    } else {
        // Default to air theme
        switchToAir();
    }

    // Auto-rotate quotes every 15 seconds
    setInterval(() => {
        if (airBtn && airBtn.classList.contains('active')) {
            if (heroQuote && heroAuthor) {
                const quote = airQuotes[currentAirQuote];
                heroQuote.textContent = `"${quote.quote}"`;
                heroAuthor.textContent = quote.author;
                currentAirQuote = (currentAirQuote + 1) % airQuotes.length;
            }
        } else if (waterBtn && waterBtn.classList.contains('active')) {
            if (heroQuote && heroAuthor) {
                const quote = waterQuotes[currentWaterQuote];
                heroQuote.textContent = `"${quote.quote}"`;
                heroAuthor.textContent = quote.author;
                currentWaterQuote = (currentWaterQuote + 1) % waterQuotes.length;
            }
        }
    }, 15000);
}

// Flash Messages
function initFlashMessages() {
    const flashMessages = document.querySelectorAll('.flash-message');
    
    flashMessages.forEach(message => {
        const closeBtn = message.querySelector('.flash-close');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                message.style.animation = 'slideOutRight 0.3s ease forwards';
                setTimeout(() => {
                    message.remove();
                }, 300);
            });
        }

        // Auto-hide after 5 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.style.animation = 'slideOutRight 0.3s ease forwards';
                setTimeout(() => {
                    message.remove();
                }, 300);
            }
        }, 5000);
    });
}

// Chatbot Functionality
function initChatbot() {
    const chatbotModal = document.getElementById('chatbotModal');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendChat');
    const chatContainer = document.querySelector('.chat-container');
    const modalClose = document.querySelector('.modal-close');

    if (!chatbotModal) return;

    function openChatbot() {
        chatbotModal.style.display = 'block';
        setTimeout(() => {
            chatbotModal.style.opacity = '1';
        }, 10);
        chatInput.focus();
    }

    function closeChatbot() {
        chatbotModal.style.opacity = '0';
        setTimeout(() => {
            chatbotModal.style.display = 'none';
        }, 300);
    }

    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';

        // Add bot response after delay
        setTimeout(() => {
            addMessage('Output Not Supported', 'bot');
        }, 1000);
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}-message`;
        
        const icon = sender === 'user' ? '👤' : '🤖';
        messageDiv.innerHTML = `
            <span class="message-icon">${icon}</span>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
        
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    // Event listeners
    window.openChatbot = openChatbot;
    
    if (modalClose) {
        modalClose.addEventListener('click', closeChatbot);
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Close modal when clicking outside
    chatbotModal.addEventListener('click', (e) => {
        if (e.target === chatbotModal) {
            closeChatbot();
        }
    });
}

// Video Background Management
function initVideoBackgrounds() {
    const airVideo = document.getElementById('airVideo');
    const waterVideo = document.getElementById('waterVideo');
    const body = document.body;

    console.log('🎬 Initializing video backgrounds...');
    console.log('Air video element:', airVideo);
    console.log('Water video element:', waterVideo);

    if (airVideo) {
        console.log('Air video source:', airVideo.querySelector('source')?.src);
        
        // Force video to be visible for debugging - full opacity
        airVideo.style.opacity = '1';
        airVideo.style.zIndex = '-2';
        
        airVideo.addEventListener('loadeddata', () => {
            console.log('✅ Air video loaded successfully');
            body.classList.remove('video-fallback');
        });

        airVideo.addEventListener('canplay', () => {
            console.log('✅ Air video can play');
            // Try to play the video
            airVideo.play().then(() => {
                console.log('✅ Air video playing');
            }).catch((error) => {
                console.log('⚠️ Air video autoplay prevented:', error);
            });
        });

        airVideo.addEventListener('error', (e) => {
            console.error('❌ Air video error:', e);
            console.log('Using gradient fallback for air theme');
            body.classList.add('video-fallback');
        });

        airVideo.addEventListener('loadstart', () => {
            console.log('🔄 Air video loading started...');
        });

        // Force load the video
        airVideo.load();
    }

    if (waterVideo) {
        console.log('Water video source:', waterVideo.querySelector('source')?.src);
        
        waterVideo.addEventListener('loadeddata', () => {
            console.log('✅ Water video loaded successfully');
            body.classList.remove('video-fallback');
        });

        waterVideo.addEventListener('canplay', () => {
            console.log('✅ Water video can play');
        });

        waterVideo.addEventListener('error', (e) => {
            console.error('❌ Water video error:', e);
            console.log('Using gradient fallback for water theme');
            body.classList.add('video-fallback');
        });

        waterVideo.addEventListener('loadstart', () => {
            console.log('🔄 Water video loading started...');
        });

        // Preload the water video
        waterVideo.load();
    }

    // Check video loading status after timeout
    setTimeout(() => {
        console.log('🔍 Video status check:');
        console.log('Air video ready state:', airVideo?.readyState);
        console.log('Water video ready state:', waterVideo?.readyState);
        
        if (airVideo?.readyState >= 2) {
            console.log('✅ Air video is ready to play');
            airVideo.classList.add('active');
        }
        
        if (waterVideo?.readyState >= 2) {
            console.log('✅ Water video is ready to play');
        }
        
        if (airVideo?.readyState < 2 && waterVideo?.readyState < 2) {
            console.log('⚠️ Videos not loading, enabling fallback gradients');
            body.classList.add('video-fallback');
        }
    }, 3000);

    // Force video visibility for debugging - full opacity
    setTimeout(() => {
        if (airVideo) {
            console.log('🔧 Force showing air video for debugging');
            airVideo.style.opacity = '1'; // Full opacity
            airVideo.style.display = 'block';
            airVideo.classList.add('active');
        }
    }, 1000);
}

// Scroll Effects
function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(0, 0, 0, 0.8)';
            } else {
                navbar.style.background = 'rgba(0, 0, 0, 0.35)';
            }
        });
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.stat-card, .featured-card, .category-card').forEach(el => {
        observer.observe(el);
    });
}

// Dropdown Functionality
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const menu = dropdown.querySelector('.dropdown-menu');
        if (!menu) return;
        
        let isOpen = false;
        let hoverTimeout;
        
        // Show dropdown on hover
        dropdown.addEventListener('mouseenter', () => {
            clearTimeout(hoverTimeout);
            isOpen = true;
            menu.style.display = 'block';
            setTimeout(() => {
                menu.classList.add('show');
            }, 10);
        });
        
        // Hide dropdown on mouse leave with delay
        dropdown.addEventListener('mouseleave', () => {
            hoverTimeout = setTimeout(() => {
                isOpen = false;
                menu.classList.remove('show');
                setTimeout(() => {
                    if (!isOpen) {
                        menu.style.display = 'none';
                    }
                }, 300);
            }, 100);
        });
        
        // Keep dropdown open when hovering over menu
        menu.addEventListener('mouseenter', () => {
            clearTimeout(hoverTimeout);
            isOpen = true;
        });
        
        menu.addEventListener('mouseleave', () => {
            hoverTimeout = setTimeout(() => {
                isOpen = false;
                menu.classList.remove('show');
                setTimeout(() => {
                    if (!isOpen) {
                        menu.style.display = 'none';
                    }
                }, 300);
            }, 100);
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target)) {
                const menu = dropdown.querySelector('.dropdown-menu');
                if (menu) {
                    menu.classList.remove('show');
                    setTimeout(() => {
                        menu.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
    
    // Close dropdowns on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            dropdowns.forEach(dropdown => {
                const menu = dropdown.querySelector('.dropdown-menu');
                if (menu) {
                    menu.classList.remove('show');
                    setTimeout(() => {
                        menu.style.display = 'none';
                    }, 300);
                }
            });
        }
    });
}

// Tooltip Functionality
function initTooltips() {
    const tooltips = document.querySelectorAll('.tooltip');
    
    tooltips.forEach(tooltip => {
        tooltip.addEventListener('mouseenter', () => {
            const tooltipText = tooltip.getAttribute('data-tooltip');
            if (tooltipText) {
                tooltip.setAttribute('aria-label', tooltipText);
            }
        });
    });
}

// Utility Functions
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// API Helper Functions
async function fetchAPI(endpoint, options = {}) {
    try {
        const response = await fetch(endpoint, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        throw error;
    }
}

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        const errorElement = input.parentNode.querySelector('.form-error');
        
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            if (errorElement) {
                errorElement.textContent = 'This field is required';
            }
        } else {
            input.classList.remove('error');
            if (errorElement) {
                errorElement.textContent = '';
            }
        }
    });

    return isValid;
}

// Loading States
function showLoading(element) {
    const originalContent = element.innerHTML;
    element.innerHTML = '<span class="loading-spinner"></span> Loading...';
    element.disabled = true;
    return originalContent;
}

function hideLoading(element, originalContent) {
    element.innerHTML = originalContent;
    element.disabled = false;
}

// Export functions for use in other scripts
window.INNOVENGERS = {
    formatNumber,
    animateCounter,
    debounce,
    fetchAPI,
    validateForm,
    showLoading,
    hideLoading,
    isLoggedIn: () => {
        // Check if user is logged in by looking for session data
        return document.body.dataset.userId || 
               document.querySelector('.profile-menu .profile-icon') !== null ||
               window.location.pathname.includes('/profile') ||
               document.cookie.includes('session');
    },
    showNotification: (message, type = 'info') => {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--glass-bg);
            backdrop-filter: blur(12px);
            border: 1px solid var(--glass-border);
            border-radius: var(--radius-md);
            padding: var(--spacing-md) var(--spacing-lg);
            color: var(--white);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: var(--spacing-md);
            max-width: 400px;
            animation: slideInRight 0.3s ease;
            box-shadow: var(--shadow-lg);
        `;

        // Add type-specific styling
        if (type === 'success') {
            notification.style.borderLeftColor = 'var(--excellent)';
            notification.style.borderLeftWidth = '4px';
        } else if (type === 'error') {
            notification.style.borderLeftColor = 'var(--hazardous)';
            notification.style.borderLeftWidth = '4px';
        } else if (type === 'info') {
            notification.style.borderLeftColor = 'var(--light-blue)';
            notification.style.borderLeftWidth = '4px';
        }

        // Add close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: var(--white);
            font-size: var(--font-size-lg);
            cursor: pointer;
            opacity: 0.7;
            margin-left: auto;
        `;
        
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
};

// Add CSS for notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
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
document.head.appendChild(notificationStyle);