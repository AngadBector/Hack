// Eco-Friendly Popup Advertisement
// Shows only once per user visit using localStorage

class EcoPopup {
    constructor() {
        // Check if popup already exists on current page
        if (document.getElementById('ecoPopupOverlay')) {
            console.log('🌱 EcoPopup: Already exists on page, skipping');
            return;
        }
        
        // Set instance reference
        window.ecoPopupInstance = this;
        
        this.sponsors = [
            {
                name: 'Tesla Energy',
                tagline: 'Accelerating Sustainable Energy',
                logo: 'sponsor-1.png',
                focus: 'air',
                campaign: 'Clean Air Cities Initiative'
            },
            {
                name: 'Patagonia',
                tagline: 'We\'re in business to save our home planet',
                logo: 'sponsor-2.png',
                focus: 'air',
                campaign: '1% for the Planet'
            },
            {
                name: 'Microsoft',
                tagline: 'Carbon Negative by 2030',
                logo: 'sponsor-3.png',
                focus: 'air',
                campaign: 'Climate Innovation Fund'
            },
            {
                name: 'Unilever',
                tagline: 'Sustainable Living Brands',
                logo: 'sponsor-4.png',
                focus: 'water',
                campaign: 'Clean Water for All'
            },
            {
                name: 'IKEA',
                tagline: 'People & Planet Positive',
                logo: 'sponsor-5.png',
                focus: 'air',
                campaign: 'Renewable Energy Initiative'
            },
            {
                name: 'Coca-Cola',
                tagline: 'World Without Waste',
                logo: 'sponsor-6.png',
                focus: 'water',
                campaign: 'Water Stewardship Program'
            }
        ];
        
        this.messages = {
            air: {
                title: 'Clean Air for Healthy Cities',
                content: 'Air pollution causes 7 million premature deaths annually. Join leading companies in creating cleaner, healthier communities worldwide.',
                stats: [
                    { icon: '🌱', number: '12M+', label: 'Trees Planted Globally' },
                    { icon: '🏭', number: '45%', label: 'Industrial Emissions Cut' }
                ],
                cta: 'Support Clean Air Initiatives'
            },
            water: {
                title: 'Safe Water for Every Community',
                content: '2 billion people lack access to safely managed drinking water. Together, we can ensure clean water reaches every corner of the world.',
                stats: [
                    { icon: '💧', number: '50M+', label: 'People Served Clean Water' },
                    { icon: '🌊', number: '2,500+', label: 'Water Projects Funded' }
                ],
                cta: 'Join Water Conservation Efforts'
            }
        };
        
        this.countdownTime = 5; // 5 seconds
        this.currentCountdown = this.countdownTime;
        this.countdownInterval = null;
        this.isShowing = false;
        
        this.init();
    }
    
    init() {
        console.log('🌱 EcoPopup: init() called');
        
        // Check if we're on the home page
        if (!this.isHomePage()) {
            console.log('🌱 EcoPopup: Not on home page, skipping');
            return;
        }
        
        // Check if popup already exists
        if (document.getElementById('ecoPopupOverlay')) {
            console.log('🌱 EcoPopup: Already exists, skipping');
            return;
        }
        
        console.log('🌱 EcoPopup: On home page, will show popup');
        
        // Show popup immediately
        if (document.readyState === 'loading') {
            console.log('🌱 EcoPopup: DOM still loading, adding event listener');
            document.addEventListener('DOMContentLoaded', () => {
                this.show();
            });
        } else {
            console.log('🌱 EcoPopup: DOM ready, showing popup now');
            this.show();
        }
    }
    
    isHomePage() {
        // Check multiple ways to determine if we're on home page
        const currentPath = window.location.pathname;
        const currentUrl = window.location.href;
        
        // Check for home page patterns
        const homePatterns = [
            '/',           // Root path
            '/home',       // Explicit home path
            '/index',      // Index page
            '/index.html', // Static index
            ''             // Empty path
        ];
        
        // Check if current path matches home patterns
        const isHomeByPath = homePatterns.includes(currentPath) || 
                            currentPath === '/' || 
                            currentPath.endsWith('/') && currentPath.length <= 1;
        
        // Check if URL contains home indicators
        const isHomeByUrl = currentUrl.includes('/home') || 
                           currentUrl.endsWith('/') || 
                           currentUrl.split('/').pop() === '' ||
                           currentUrl.split('/').pop() === 'index.html';
        
        // Check for Flask route indicators (if available)
        const isHomeByTitle = document.title.includes('Home') || 
                             document.title.includes('INNOVENGERS | Environmental Awareness');
        
        // Check body classes or data attributes that might indicate home page
        const bodyClasses = document.body.className;
        const isHomeByBody = bodyClasses.includes('home') || 
                            bodyClasses.includes('index') ||
                            document.body.dataset.page === 'home';
        
        const isHome = isHomeByPath || isHomeByUrl || isHomeByTitle || isHomeByBody;
        
        console.log('🌱 EcoPopup: Home page detection:', {
            currentPath,
            currentUrl: currentUrl.substring(0, 50) + '...',
            isHomeByPath,
            isHomeByUrl,
            isHomeByTitle,
            isHomeByBody,
            finalResult: isHome
        });
        
        return isHome;
    }
    
    show() {
        console.log('🌱 EcoPopup: show() called');
        if (this.isShowing) {
            console.log('🌱 EcoPopup: Already showing, skipping');
            return;
        }
        
        console.log('🌱 EcoPopup: Creating popup...');
        this.isShowing = true;
        this.createPopup();
        this.startCountdown();
        
        // Don't mark as seen - let it show again on refresh
        console.log('🌱 Eco-friendly popup displayed (will show again on refresh)');
    }
    
    createPopup() {
        // Select random sponsor
        const sponsor = this.sponsors[Math.floor(Math.random() * this.sponsors.length)];
        const message = this.messages[sponsor.focus];
        
        // Create popup HTML
        const popupHTML = `
            <div class="eco-popup-overlay" id="ecoPopupOverlay">
                <div class="eco-popup" role="dialog" aria-labelledby="ecoPopupTitle" aria-describedby="ecoPopupContent">
                    <div class="eco-popup-header">
                        <button class="eco-popup-close" id="ecoPopupClose" aria-label="Close popup">
                            <i class="fas fa-times"></i>
                        </button>
                        <h2 class="eco-popup-title" id="ecoPopupTitle">
                            <i class="fas fa-globe-americas"></i>
                            Environmental Action Network
                        </h2>
                        <p class="eco-popup-subtitle">Creating sustainable change together</p>
                    </div>
                    
                    <div class="eco-popup-content" id="ecoPopupContent">
                        <div class="eco-message">
                            <h3>${message.title}</h3>
                            <p>${message.content}</p>
                        </div>
                        
                        <div class="eco-stats">
                            ${message.stats.map(stat => `
                                <div class="eco-stat ${sponsor.focus === 'water' ? 'water' : ''}">
                                    <span class="eco-stat-icon">${stat.icon}</span>
                                    <div class="eco-stat-number">${stat.number}</div>
                                    <div class="eco-stat-label">${stat.label}</div>
                                </div>
                            `).join('')}
                        </div>
                        
                        <div class="sponsor-section">
                            <div class="sponsor-label">In Partnership With</div>
                            <div class="sponsor-content">
                                <img src="/static/images/${sponsor.logo}" alt="${sponsor.name}" class="sponsor-logo">
                                <div class="sponsor-info">
                                    <h4>${sponsor.name}</h4>
                                    <p>${sponsor.tagline}</p>
                                    <small style="color: #666; font-size: 0.75rem;">${sponsor.campaign}</small>
                                </div>
                            </div>
                        </div>
                        
                        <div class="countdown-section">
                            <div class="countdown-text">This message will close automatically in:</div>
                            <div class="countdown-timer">
                                <div class="countdown-circle">
                                    <span id="countdownNumber">${this.countdownTime}</span>
                                </div>
                                <span>seconds</span>
                            </div>
                        </div>
                        
                        <div class="eco-actions">
                            <button class="eco-btn eco-btn-primary" id="learnMoreBtn">
                                <i class="fas fa-heart"></i>
                                ${message.cta}
                            </button>
                            <button class="eco-btn eco-btn-secondary" id="closeNowBtn">
                                <i class="fas fa-times"></i>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add popup to page
        document.body.insertAdjacentHTML('beforeend', popupHTML);
        
        // Get elements
        this.overlay = document.getElementById('ecoPopupOverlay');
        this.popup = this.overlay.querySelector('.eco-popup');
        this.countdownElement = document.getElementById('countdownNumber');
        
        // Add event listeners
        this.addEventListeners();
        
        // Show popup with animation
        setTimeout(() => {
            this.overlay.classList.add('show');
        }, 100);
        
        // Focus management for accessibility
        this.popup.focus();
        this.trapFocus();
    }
    
    addEventListeners() {
        // Close button - Single, reliable approach
        const closeBtn = document.getElementById('ecoPopupClose');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🌱 EcoPopup: Close button clicked');
                this.close();
            }, { once: true }); // Use once: true to prevent multiple listeners
        }
        
        const closeNowBtn = document.getElementById('closeNowBtn');
        if (closeNowBtn) {
            closeNowBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🌱 EcoPopup: Close now button clicked');
                this.close();
            }, { once: true });
        }
        
        // Learn more button
        const learnMoreBtn = document.getElementById('learnMoreBtn');
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', () => {
                // Scroll to environmental data section or redirect
                this.close();
                setTimeout(() => {
                    const envSection = document.querySelector('.environmental-stats') || 
                                     document.querySelector('.stats-container') ||
                                     document.querySelector('.featured-section');
                    if (envSection) {
                        envSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 300);
            });
        }
        
        // Close on overlay click
        if (this.overlay) {
            this.overlay.addEventListener('click', (e) => {
                if (e.target === this.overlay) {
                    this.close();
                }
            });
        }
        
        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape' && this.isShowing) {
                this.close();
            }
        };
        document.addEventListener('keydown', escapeHandler, { once: true });
    }
    
    startCountdown() {
        this.currentCountdown = this.countdownTime;
        
        this.countdownInterval = setInterval(() => {
            this.currentCountdown--;
            
            if (this.countdownElement) {
                this.countdownElement.textContent = this.currentCountdown;
                
                // Add pulsing animation on last 3 seconds
                if (this.currentCountdown <= 3) {
                    this.countdownElement.parentElement.style.animation = 'pulse 0.5s ease-in-out';
                }
            }
            
            if (this.currentCountdown <= 0) {
                this.close();
            }
        }, 1000);
    }
    
    close() {
        if (!this.isShowing) return;
        
        console.log('🌱 EcoPopup: Closing...');
        this.isShowing = false;
        
        // Clear countdown
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
            this.countdownInterval = null;
        }
        
        // Add smooth closing animation
        if (this.overlay) {
            this.overlay.style.transition = 'all 0.3s ease';
            this.overlay.style.opacity = '0';
            this.overlay.style.transform = 'scale(0.9)';
            
            // Remove popup after animation
            setTimeout(() => {
                if (this.overlay && this.overlay.parentNode) {
                    this.overlay.parentNode.removeChild(this.overlay);
                    console.log('🌱 EcoPopup: Removed after animation');
                }
            }, 300);
        }
        
        // Reset instance tracker so it can show again on theme change
        window.ecoPopupInstance = null;
        
        console.log('🌱 Eco-friendly popup closed (will show again on page reload)');
    }
    
    trapFocus() {
        // Get all focusable elements
        const focusableElements = this.popup.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        // Trap focus within popup
        document.addEventListener('keydown', (e) => {
            if (!this.isShowing) return;
            
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        });
    }
    
    // Static method to manually trigger popup (for testing)
    static showTestPopup() {
        // Clear localStorage to force show
        localStorage.removeItem('innovengers-eco-popup-seen');
        localStorage.removeItem('innovengers-eco-popup-date');
        
        // Create new instance
        new EcoPopup();
    }
    
    // Static method to reset popup (for testing)
    static resetPopup() {
        localStorage.removeItem('innovengers-eco-popup-seen');
        localStorage.removeItem('innovengers-eco-popup-date');
        console.log('🔄 Eco popup reset - will show on next page load');
    }
}

// Initialize popup when DOM is ready - Always show on home page
function initializeEcoPopup() {
    console.log('🌱 Eco-popup: Initializing...');
    
    // Check if we're on home page first
    const isHomePage = checkIfHomePage();
    if (!isHomePage) {
        console.log('🌱 Eco-popup: Not on home page, skipping initialization');
        return;
    }
    
    try {
        // Always show popup on home page load
        console.log('🌱 Eco-popup: On home page, creating instance...');
        new EcoPopup();
        console.log('🌱 EcoPopup: Instance created successfully');
    } catch (error) {
        console.error('🌱 Eco-popup: Error creating instance:', error);
    }
}

// Helper function to check if we're on home page
function checkIfHomePage() {
    const currentPath = window.location.pathname;
    const currentUrl = window.location.href;
    
    // Check for home page patterns
    const homePatterns = [
        '/',           // Root path
        '/home',       // Explicit home path
        '/index',      // Index page
        '/index.html', // Static index
        ''             // Empty path
    ];
    
    // Check if current path matches home patterns
    const isHomeByPath = homePatterns.includes(currentPath) || 
                        currentPath === '/' || 
                        currentPath.endsWith('/') && currentPath.length <= 1;
    
    // Check if URL contains home indicators
    const isHomeByUrl = currentUrl.includes('/home') || 
                       currentUrl.endsWith('/') || 
                       currentUrl.split('/').pop() === '' ||
                       currentUrl.split('/').pop() === 'index.html';
    
    // Check for Flask route indicators (if available)
    const isHomeByTitle = document.title.includes('Home') || 
                         document.title.includes('INNOVENGERS | Environmental Awareness');
    
    const isHome = isHomeByPath || isHomeByUrl || isHomeByTitle;
    
    console.log('🌱 Eco-popup: Home page check:', {
        currentPath,
        isHomeByPath,
        isHomeByUrl,
        isHomeByTitle,
        finalResult: isHome
    });
    
    return isHome;
}

// Multiple initialization attempts to ensure popup shows
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 Eco-popup: DOM Content Loaded');
    
    // Check if we're on home page before showing popup
    if (checkIfHomePage()) {
        console.log('🌱 Will show eco popup on home page only');
        setTimeout(initializeEcoPopup, 100);
    } else {
        console.log('🌱 Not on home page, eco popup will not show');
    }
});

// Listen for theme changes and show eco popup again
document.addEventListener('themeChanged', (event) => {
    console.log('🌱 Eco-popup: Theme changed to', event.detail.theme);
    
    // Check if we're on home page
    if (!checkIfHomePage()) {
        console.log('🌱 Eco-popup: Not on home page, skipping theme change response');
        return;
    }
    
    // Remove existing popup if present
    const existingPopup = document.getElementById('ecoPopupOverlay');
    if (existingPopup) {
        existingPopup.remove();
        console.log('🌱 Eco-popup: Removed existing popup for theme change');
    }
    
    // Reset instance tracker
    window.ecoPopupInstance = null;
    
    // Show new popup with new theme colors
    setTimeout(() => {
        try {
            new EcoPopup();
            console.log('🌱 Eco-popup: New instance created for theme change');
        } catch (error) {
            console.error('🌱 Eco-popup: Error creating instance for theme change:', error);
        }
    }, 800); // Slightly longer delay to ensure theme transition is complete
});

// Also try immediate initialization if DOM is already ready
if (document.readyState === 'loading') {
    console.log('🌱 Eco-popup: DOM still loading, waiting...');
} else {
    console.log('🌱 Eco-popup: DOM already ready, checking if home page...');
    if (checkIfHomePage()) {
        setTimeout(initializeEcoPopup, 200);
    }
}

// Additional initialization on window load (fallback)
window.addEventListener('load', () => {
    console.log('🌱 Eco-popup: Window loaded, checking if home page...');
    setTimeout(() => {
        if (checkIfHomePage()) {
            const hasPopup = document.getElementById('ecoPopupOverlay');
            
            if (!hasPopup) {
                console.log('🌱 Eco-popup: On home page but no popup found, force showing...');
                forceShowEcoPopup();
            }
        } else {
            console.log('🌱 Eco-popup: Not on home page, skipping window load initialization');
        }
    }, 500);
});

// Force show popup function
function forceShowEcoPopup() {
    console.log('🚀 Force showing eco popup...');
    
    try {
        new EcoPopup();
        console.log('✅ Eco popup forced to show');
    } catch (error) {
        console.error('❌ Error forcing popup:', error);
    }
}

// Make functions available globally for testing
window.forceShowEcoPopup = forceShowEcoPopup;
window.initializeEcoPopup = initializeEcoPopup;

// Add CSS for pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Export for testing purposes
window.EcoPopup = EcoPopup;