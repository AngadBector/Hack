// INNOVENGERS - Home Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initCounterAnimations();
    initHeroAnimations();
    initParallaxEffects();
    initStatsUpdates();
});

// Counter Animations for Stats
function initCounterAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

// Enhanced counter animation with easing
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = performance.now();
    
    function easeOutQuart(t) {
        return 1 - (--t) * t * t * t;
    }

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuart(progress);
        const current = Math.floor(start + (target - start) * easedProgress);
        
        element.textContent = window.INNOVENGERS.formatNumber(current);
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = window.INNOVENGERS.formatNumber(target);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Hero Section Animations
function initHeroAnimations() {
    const heroElements = document.querySelectorAll('.hero-quote, .hero-author, .hero-buttons');
    
    // Stagger animation for hero elements
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 200 * (index + 1));
    });

    // Typing effect for hero quote (optional enhancement)
    const heroQuote = document.querySelector('.hero-quote');
    if (heroQuote && heroQuote.textContent) {
        // Store original text
        const originalText = heroQuote.textContent;
        heroQuote.textContent = '';
        
        // Typing animation
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                heroQuote.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Start typing after initial delay
        setTimeout(typeWriter, 1000);
    }
}

// Parallax Effects
function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.hero-section, .stats-section');
    
    window.addEventListener('scroll', window.INNOVENGERS.debounce(() => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    }, 10));
}

// Real-time Stats Updates (Mock)
function initStatsUpdates() {
    const stats = {
        aqi: { element: document.querySelector('.air-theme .stat-number'), current: 156, target: 156 },
        wqi: { element: document.querySelector('.water-theme .stat-number'), current: 72, target: 72 },
        users: { element: document.querySelector('.community-theme .stat-number'), current: 2847, target: 2847 },
        actions: { element: document.querySelector('.impact-theme .stat-number'), current: 15420, target: 15420 }
    };

    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        updateStats(stats);
    }, 30000);

    // Initial update after page load
    setTimeout(() => {
        updateStats(stats);
    }, 5000);
}

function updateStats(stats) {
    // Simulate small changes in stats
    Object.keys(stats).forEach(key => {
        const stat = stats[key];
        if (!stat.element) return;

        let change = 0;
        switch(key) {
            case 'aqi':
                change = Math.floor(Math.random() * 10) - 5; // ±5
                stat.target = Math.max(50, Math.min(300, stat.current + change));
                break;
            case 'wqi':
                change = Math.floor(Math.random() * 6) - 3; // ±3
                stat.target = Math.max(30, Math.min(100, stat.current + change));
                break;
            case 'users':
                change = Math.floor(Math.random() * 20) + 1; // +1 to +20
                stat.target = stat.current + change;
                break;
            case 'actions':
                change = Math.floor(Math.random() * 50) + 10; // +10 to +60
                stat.target = stat.current + change;
                break;
        }

        // Animate to new value
        animateStatUpdate(stat.element, stat.current, stat.target);
        stat.current = stat.target;

        // Update status if needed
        updateStatStatus(key, stat.target);
    });
}

function animateStatUpdate(element, from, to) {
    const duration = 1500;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(from + (to - from) * progress);
        
        element.textContent = window.INNOVENGERS.formatNumber(current);
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function updateStatStatus(statType, value) {
    let statusElement, statusText, statusClass;
    
    switch(statType) {
        case 'aqi':
            statusElement = document.querySelector('.air-theme .stat-status');
            if (value <= 50) {
                statusText = 'Good';
                statusClass = 'good';
            } else if (value <= 100) {
                statusText = 'Moderate';
                statusClass = 'moderate';
            } else if (value <= 150) {
                statusText = 'Unhealthy';
                statusClass = 'unhealthy';
            } else {
                statusText = 'Hazardous';
                statusClass = 'hazardous';
            }
            break;
            
        case 'wqi':
            statusElement = document.querySelector('.water-theme .stat-status');
            if (value >= 80) {
                statusText = 'Excellent';
                statusClass = 'excellent';
            } else if (value >= 60) {
                statusText = 'Good';
                statusClass = 'good';
            } else if (value >= 40) {
                statusText = 'Fair';
                statusClass = 'moderate';
            } else {
                statusText = 'Poor';
                statusClass = 'unhealthy';
            }
            break;
    }
    
    if (statusElement && statusText) {
        statusElement.textContent = statusText;
        statusElement.className = `stat-status ${statusClass}`;
    }
}

// Interactive Card Hover Effects
document.querySelectorAll('.featured-card, .category-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-12px) scale(1.02)';
        this.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.4)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '';
    });
});

// Scroll-triggered Animations
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.stat-card, .featured-card, .category-card, .feature');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);

    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'all 0.6s ease';
        observer.observe(element);
    });
}

// Initialize scroll animations
initScrollAnimations();

// Dynamic Background Particles (Optional Enhancement)
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles-container';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        opacity: 0.3;
    `;
    
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 50; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: var(--primary-green);
        border-radius: 50%;
        animation: float ${Math.random() * 10 + 10}s infinite linear;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.5 + 0.2};
    `;
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 20000);
}

// Add floating animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% { transform: translateY(100vh) rotate(0deg); }
        100% { transform: translateY(-100vh) rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Initialize particles (uncomment to enable)
// createParticles();

// Performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

monitorPerformance();

// Functions for home page action buttons
function joinWaterConservationFromHome() {
    // Check if user is logged in
    if (!window.INNOVENGERS.isLoggedIn()) {
        window.INNOVENGERS.showNotification('Please login to join water conservation drive', 'info');
        window.location.href = '/login';
        return;
    }
    
    // Redirect to rewards page with water conservation focus
    window.location.href = '/rewards#water-conservation';
}

function startSuccessStoryFromHome() {
    // Check if user is logged in
    if (!window.INNOVENGERS.isLoggedIn()) {
        window.INNOVENGERS.showNotification('Please login to share your success story', 'info');
        window.location.href = '/login';
        return;
    }
    
    // Redirect to rewards page with success story focus
    window.location.href = '/rewards#success-story';
}