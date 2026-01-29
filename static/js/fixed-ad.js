// Fixed Advertisement Box
// Always visible advertisement that stays on the page

class FixedAdvertisement {
    constructor() {
        this.sponsors = [
            {
                name: 'Tesla Energy',
                tagline: 'Accelerating Sustainable Energy',
                logo: 'sponsor-1.png',
                focus: 'air',
                campaign: 'Clean Air Cities Initiative'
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
            }
        ];
        
        this.messages = {
            air: {
                title: 'Clean Air Initiative',
                content: 'Join the movement for cleaner cities and healthier communities.',
                stats: [
                    { icon: '🌱', number: '12M+', label: 'Trees Planted' },
                    { icon: '🏭', number: '45%', label: 'Emissions Cut' }
                ],
                cta: 'Support Clean Air'
            },
            water: {
                title: 'Water Conservation',
                content: 'Help ensure clean water access for communities worldwide.',
                stats: [
                    { icon: '💧', number: '50M+', label: 'People Served' },
                    { icon: '🌊', number: '2.5K+', label: 'Projects Funded' }
                ],
                cta: 'Join Water Efforts'
            }
        };
        
        this.currentSponsor = null;
        this.isVisible = true;
        this.rotationInterval = null;
        
        this.init();
    }
    
    init() {
        console.log('🌱 Fixed Advertisement: Initializing...');
        
        // Check if we're on the home page
        if (!this.isHomePage()) {
            console.log('🌱 Fixed Advertisement: Not on home page, skipping');
            return;
        }
        
        // Always show advertisement on home page load (don't check localStorage)
        console.log('🌱 Fixed Advertisement: On home page, will show advertisement');
        
        // Show immediately - no delay
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.create(); // No delay
            });
        } else {
            this.create(); // Show immediately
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
        
        console.log('🌱 Fixed Advertisement: Home page detection:', {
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
    
    create() {
        console.log('🌱 Fixed Advertisement: Creating...');
        
        // Select random sponsor
        this.currentSponsor = this.sponsors[Math.floor(Math.random() * this.sponsors.length)];
        const message = this.messages[this.currentSponsor.focus];
        
        // Create advertisement HTML
        const adHTML = `
            <div class="fixed-ad-container" id="fixedAdContainer">
                <div class="fixed-ad-header">
                    <button class="fixed-ad-close" id="fixedAdClose" aria-label="Close advertisement" 
                            onclick="event.preventDefault(); event.stopPropagation(); console.log('Inline close clicked'); document.getElementById('fixedAdContainer').remove();">
                        <i class="fas fa-times"></i>
                    </button>
                    <h3 class="fixed-ad-title">
                        <i class="fas fa-globe-americas"></i>
                        Environmental Action
                    </h3>
                    <p class="fixed-ad-subtitle">Making a difference together</p>
                </div>
                
                <div class="fixed-ad-content">
                    <div class="fixed-ad-message">
                        <h4>${message.title}</h4>
                        <p>${message.content}</p>
                    </div>
                    
                    <div class="fixed-ad-stats">
                        ${message.stats.map(stat => `
                            <div class="fixed-ad-stat ${this.currentSponsor.focus === 'water' ? 'water' : ''}">
                                <span class="fixed-ad-stat-icon">${stat.icon}</span>
                                <div class="fixed-ad-stat-number">${stat.number}</div>
                                <div class="fixed-ad-stat-label">${stat.label}</div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="fixed-ad-sponsor">
                        <div class="fixed-ad-sponsor-label">In Partnership With</div>
                        <div class="fixed-ad-sponsor-content">
                            <img src="/static/images/${this.currentSponsor.logo}" 
                                 alt="${this.currentSponsor.name}" 
                                 class="fixed-ad-sponsor-logo"
                                 onerror="this.style.display='none'">
                            <div class="fixed-ad-sponsor-info">
                                <h5>${this.currentSponsor.name}</h5>
                                <p>${this.currentSponsor.tagline}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="fixed-ad-cta">
                        <button class="fixed-ad-btn" id="fixedAdCta">
                            <i class="fas fa-heart"></i>
                            ${message.cta}
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add to page
        document.body.insertAdjacentHTML('beforeend', adHTML);
        
        // Add event listeners
        this.addEventListeners();
        
        // Additional global click handler for close button as ultimate fallback
        document.addEventListener('click', (e) => {
            if (e.target && (e.target.id === 'fixedAdClose' || e.target.closest('#fixedAdClose'))) {
                e.preventDefault();
                e.stopPropagation();
                console.log('🌱 Fixed Advertisement: Global click handler triggered');
                this.closeImmediately();
                return false;
            }
        }, true); // Use capture phase
        
        // Start rotation timer (change sponsor every 30 seconds)
        this.startRotation();
        
        console.log('🌱 Fixed Advertisement: Created successfully');
    }
    
    addEventListeners() {
        console.log('🌱 Fixed Advertisement: Adding event listeners...');
        
        // Close button - Multiple approaches for maximum compatibility
        const closeBtn = document.getElementById('fixedAdClose');
        if (closeBtn) {
            // Method 1: Direct onclick property
            closeBtn.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🌱 Fixed Advertisement: Close button clicked (onclick property)');
                this.closeImmediately();
                return false;
            };
            
            // Method 2: addEventListener for click
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🌱 Fixed Advertisement: Close button clicked (addEventListener click)');
                this.closeImmediately();
                return false;
            }, { passive: false });
            
            // Method 3: addEventListener for mousedown (immediate response)
            closeBtn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🌱 Fixed Advertisement: Close button mousedown');
                this.closeImmediately();
                return false;
            }, { passive: false });
            
            // Method 4: addEventListener for touchstart (mobile)
            closeBtn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🌱 Fixed Advertisement: Close button touchstart');
                this.closeImmediately();
                return false;
            }, { passive: false });
            
            // Method 5: Direct event handler assignment
            closeBtn.onmousedown = (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('🌱 Fixed Advertisement: Close button onmousedown property');
                this.closeImmediately();
                return false;
            };
            
            console.log('🌱 Fixed Advertisement: All close button listeners added');
        } else {
            console.error('🌱 Fixed Advertisement: Close button not found');
        }
        
        // CTA button
        const ctaBtn = document.getElementById('fixedAdCta');
        if (ctaBtn) {
            ctaBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleCTA();
            });
            console.log('🌱 Fixed Advertisement: CTA button listener added');
        }
        
        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape' && this.isVisible) {
                console.log('🌱 Fixed Advertisement: Escape key pressed');
                this.closeImmediately();
            }
        };
        document.addEventListener('keydown', escapeHandler);
        
        // Store reference to remove later
        this.escapeHandler = escapeHandler;
        
        console.log('🌱 Fixed Advertisement: All event listeners added');
    }
    
    // Immediate close method - no animation, just remove (no localStorage)
    closeImmediately() {
        console.log('🌱 Fixed Advertisement: Closing immediately...');
        
        if (!this.isVisible) {
            console.log('🌱 Fixed Advertisement: Already closed');
            return;
        }
        
        this.isVisible = false;
        
        // Stop rotation immediately
        if (this.rotationInterval) {
            clearInterval(this.rotationInterval);
            this.rotationInterval = null;
        }
        
        // Remove escape key listener
        if (this.escapeHandler) {
            document.removeEventListener('keydown', this.escapeHandler);
            this.escapeHandler = null;
        }
        
        // Get and remove the ad container immediately
        const adContainer = document.getElementById('fixedAdContainer');
        if (adContainer) {
            // Remove immediately without animation
            adContainer.style.display = 'none';
            adContainer.style.opacity = '0';
            adContainer.style.visibility = 'hidden';
            adContainer.style.pointerEvents = 'none';
            
            // Force immediate removal
            setTimeout(() => {
                if (adContainer && adContainer.parentNode) {
                    adContainer.parentNode.removeChild(adContainer);
                }
            }, 0);
            
            console.log('🌱 Fixed Advertisement: Container removed immediately');
        }
        
        // Don't save dismissal to localStorage - let it show again on refresh
        console.log('🌱 Fixed Advertisement: Successfully closed (will show again on refresh)');
    }
    
    handleCTA() {
        console.log('🌱 Fixed Advertisement: CTA clicked');
        
        // In a real implementation, this would redirect to environmental action pages
        const actions = [
            'Learn about environmental initiatives',
            'Explore renewable energy solutions',
            'Discover water conservation programs',
            'Join community environmental projects',
            'Support sustainable development goals'
        ];
        
        const randomAction = actions[Math.floor(Math.random() * actions.length)];
        
        // Show a friendly message
        this.showMessage(`🌍 Thank you for your interest! In a real implementation, this would redirect you to: ${randomAction}`);
        
        // Track engagement (in real app, send to analytics)
        console.log('CTA engagement:', {
            sponsor: this.currentSponsor.name,
            campaign: this.currentSponsor.campaign,
            focus: this.currentSponsor.focus
        });
    }
    
    showMessage(message) {
        // Create temporary message overlay
        const messageHTML = `
            <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                        background: rgba(76, 175, 80, 0.95); color: white; padding: 20px 30px; 
                        border-radius: 10px; z-index: 10001; max-width: 400px; text-align: center;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.3);" id="tempMessage">
                <p style="margin: 0; font-size: 14px; line-height: 1.4;">${message}</p>
                <button onclick="document.getElementById('tempMessage').remove()" 
                        style="background: rgba(255,255,255,0.2); border: none; color: white; 
                               padding: 8px 15px; border-radius: 5px; margin-top: 15px; cursor: pointer;">
                    Got it!
                </button>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', messageHTML);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            const msg = document.getElementById('tempMessage');
            if (msg) msg.remove();
        }, 5000);
    }
    
    dismiss() {
        console.log('🌱 Fixed Advertisement: Dismiss method called');
        
        if (!this.isVisible) {
            console.log('🌱 Fixed Advertisement: Already dismissed');
            return;
        }
        
        this.isVisible = false;
        
        // Stop rotation
        if (this.rotationInterval) {
            clearInterval(this.rotationInterval);
            this.rotationInterval = null;
            console.log('🌱 Fixed Advertisement: Rotation stopped');
        }
        
        // Get the ad container
        const adContainer = document.getElementById('fixedAdContainer');
        if (!adContainer) {
            console.error('🌱 Fixed Advertisement: Container not found for dismissal');
            return;
        }
        
        console.log('🌱 Fixed Advertisement: Starting dismissal animation');
        
        // Add closing animation
        adContainer.classList.add('closing');
        
        // Remove after animation
        setTimeout(() => {
            if (adContainer && adContainer.parentNode) {
                adContainer.parentNode.removeChild(adContainer);
                console.log('🌱 Fixed Advertisement: Container removed from DOM');
            }
        }, 500);
        
        // Don't remember user's choice - let it show again on refresh
        console.log('🌱 Fixed Advertisement: Successfully dismissed (will show again on refresh)');
    }
    
    startRotation() {
        // Change sponsor every 30 seconds
        this.rotationInterval = setInterval(() => {
            this.rotateSponsor();
        }, 30000);
    }
    
    rotateSponsor() {
        if (!this.isVisible) return;
        
        console.log('🌱 Fixed Advertisement: Rotating sponsor...');
        
        // Select different sponsor
        let newSponsor;
        do {
            newSponsor = this.sponsors[Math.floor(Math.random() * this.sponsors.length)];
        } while (newSponsor === this.currentSponsor && this.sponsors.length > 1);
        
        this.currentSponsor = newSponsor;
        const message = this.messages[this.currentSponsor.focus];
        
        // Update content
        const adContainer = document.getElementById('fixedAdContainer');
        if (adContainer) {
            // Add fade effect
            adContainer.style.opacity = '0.7';
            
            setTimeout(() => {
                // Update sponsor info
                const sponsorLogo = adContainer.querySelector('.fixed-ad-sponsor-logo');
                const sponsorName = adContainer.querySelector('.fixed-ad-sponsor-info h5');
                const sponsorTagline = adContainer.querySelector('.fixed-ad-sponsor-info p');
                const ctaButton = adContainer.querySelector('.fixed-ad-btn');
                const title = adContainer.querySelector('.fixed-ad-message h4');
                const content = adContainer.querySelector('.fixed-ad-message p');
                
                if (sponsorLogo) sponsorLogo.src = `/static/images/${this.currentSponsor.logo}`;
                if (sponsorName) sponsorName.textContent = this.currentSponsor.name;
                if (sponsorTagline) sponsorTagline.textContent = this.currentSponsor.tagline;
                if (ctaButton) ctaButton.innerHTML = `<i class="fas fa-heart"></i> ${message.cta}`;
                if (title) title.textContent = message.title;
                if (content) content.textContent = message.content;
                
                // Update stats
                const stats = adContainer.querySelectorAll('.fixed-ad-stat');
                message.stats.forEach((stat, index) => {
                    if (stats[index]) {
                        stats[index].className = `fixed-ad-stat ${this.currentSponsor.focus === 'water' ? 'water' : ''}`;
                        stats[index].querySelector('.fixed-ad-stat-icon').textContent = stat.icon;
                        stats[index].querySelector('.fixed-ad-stat-number').textContent = stat.number;
                        stats[index].querySelector('.fixed-ad-stat-label').textContent = stat.label;
                    }
                });
                
                // Restore opacity
                adContainer.style.opacity = '1';
            }, 300);
        }
    }
    
    // Static method to manually dismiss (for testing)
    static dismiss() {
        console.log('🌱 Fixed Advertisement: Static dismiss called');
        const adContainer = document.getElementById('fixedAdContainer');
        if (adContainer) {
            // Remove immediately
            adContainer.style.display = 'none';
            adContainer.remove();
            console.log('🌱 Fixed Advertisement: Dismissed immediately via static method (will show again on refresh)');
        } else {
            console.log('🌱 Fixed Advertisement: No ad container found to dismiss');
        }
    }
    
    // Static method to reset dismissal (for testing) - now just clears any old localStorage
    static reset() {
        localStorage.removeItem('innovengers-fixed-ad-dismissed');
        console.log('🌱 Fixed Advertisement: Any old dismissal data cleared');
    }
}

// Initialize fixed advertisement when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 Fixed Advertisement: DOM ready, initializing immediately...');
    
    // Initialize immediately - no delay
    try {
        new FixedAdvertisement();
        console.log('🌱 Fixed Advertisement: Instance created immediately');
    } catch (error) {
        console.error('🌱 Fixed Advertisement: Error creating instance:', error);
    }
});

// Listen for theme changes and show advertisement again
document.addEventListener('themeChanged', (event) => {
    console.log('🌱 Fixed Advertisement: Theme changed to', event.detail.theme);
    
    // Check if we're on home page
    const isHomePage = checkIfHomePageForAd();
    if (!isHomePage) {
        console.log('🌱 Fixed Advertisement: Not on home page, skipping theme change response');
        return;
    }
    
    // Remove existing advertisement if present
    const existingAd = document.getElementById('fixedAdContainer');
    if (existingAd) {
        existingAd.remove();
        console.log('🌱 Fixed Advertisement: Removed existing ad for theme change');
    }
    
    // Show new advertisement with new theme colors
    setTimeout(() => {
        try {
            new FixedAdvertisement();
            console.log('🌱 Fixed Advertisement: New instance created for theme change');
        } catch (error) {
            console.error('🌱 Fixed Advertisement: Error creating instance for theme change:', error);
        }
    }, 500); // Small delay to ensure theme classes are applied
});

// Helper function to check if we're on home page (for theme change detection)
function checkIfHomePageForAd() {
    const currentPath = window.location.pathname;
    const currentUrl = window.location.href;
    
    const homePatterns = [
        '/',
        '/home',
        '/index',
        '/index.html',
        ''
    ];
    
    const isHomeByPath = homePatterns.includes(currentPath) || 
                        currentPath === '/' || 
                        currentPath.endsWith('/') && currentPath.length <= 1;
    
    const isHomeByUrl = currentUrl.includes('/home') || 
                       currentUrl.endsWith('/') || 
                       currentUrl.split('/').pop() === '' ||
                       currentUrl.split('/').pop() === 'index.html';
    
    const isHomeByTitle = document.title.includes('Home') || 
                         document.title.includes('INNOVENGERS | Environmental Awareness');
    
    const bodyClasses = document.body.className;
    const isHomeByBody = bodyClasses.includes('home') || 
                        bodyClasses.includes('index') ||
                        document.body.dataset.page === 'home';
    
    return isHomeByPath || isHomeByUrl || isHomeByTitle || isHomeByBody;
}

// Export for testing purposes
window.FixedAdvertisement = FixedAdvertisement;