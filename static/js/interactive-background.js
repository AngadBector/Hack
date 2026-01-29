// INNOVENGERS - Interactive Background Effects

class InteractiveBackground {
    constructor() {
        this.mouseTrails = [];
        this.floatingIcons = [];
        this.weatherElements = [];
        this.init();
    }

    init() {
        this.createLiveElements();
        this.initMouseEffects();
        this.initFloatingIcons();
        this.initWeatherSimulation();
        this.startAnimationLoop();
    }

    createLiveElements() {
        // Create container for live elements
        const container = document.createElement('div');
        container.className = 'live-background-elements';
        document.body.appendChild(container);
        this.container = container;

        // Create weather overlay
        const weatherOverlay = document.createElement('div');
        weatherOverlay.className = 'weather-overlay';
        document.body.appendChild(weatherOverlay);
        this.weatherOverlay = weatherOverlay;
    }

    initMouseEffects() {
        let mouseX = 0, mouseY = 0;
        let lastTrailTime = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Create mouse trail effect
            const now = Date.now();
            if (now - lastTrailTime > 50) { // Throttle trail creation
                this.createMouseTrail(mouseX, mouseY);
                lastTrailTime = now;
            }

            // Move floating elements slightly based on mouse position
            this.updateFloatingIconsPosition(mouseX, mouseY);
        });
    }

    createMouseTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        trail.style.left = (x - 10) + 'px';
        trail.style.top = (y - 10) + 'px';
        
        document.body.appendChild(trail);

        // Remove trail after animation
        setTimeout(() => {
            if (trail.parentNode) {
                trail.parentNode.removeChild(trail);
            }
        }, 1000);
    }

    initFloatingIcons() {
        const icons = [
            { class: 'leaf', symbol: '🍃', count: 8 },
            { class: 'droplet', symbol: '💧', count: 6 },
            { class: 'wind', symbol: '💨', count: 4 },
            { class: 'tree', symbol: '🌳', count: 3 },
            { class: 'cloud', symbol: '☁️', count: 5 }
        ];

        icons.forEach(iconType => {
            for (let i = 0; i < iconType.count; i++) {
                this.createFloatingIcon(iconType);
            }
        });
    }

    createFloatingIcon(iconType) {
        const icon = document.createElement('div');
        icon.className = `floating-icon ${iconType.class}`;
        icon.textContent = iconType.symbol;
        
        // Random position
        icon.style.left = Math.random() * window.innerWidth + 'px';
        icon.style.top = Math.random() * window.innerHeight + 'px';
        
        // Random animation delay
        icon.style.animationDelay = Math.random() * 15 + 's';
        icon.style.animationDuration = (12 + Math.random() * 8) + 's';

        this.container.appendChild(icon);
        this.floatingIcons.push(icon);
    }

    updateFloatingIconsPosition(mouseX, mouseY) {
        this.floatingIcons.forEach(icon => {
            const rect = icon.getBoundingClientRect();
            const iconX = rect.left + rect.width / 2;
            const iconY = rect.top + rect.height / 2;
            
            const distance = Math.sqrt(
                Math.pow(mouseX - iconX, 2) + Math.pow(mouseY - iconY, 2)
            );
            
            // If mouse is close, slightly move the icon away
            if (distance < 100) {
                const angle = Math.atan2(iconY - mouseY, iconX - mouseX);
                const force = (100 - distance) / 100;
                const moveX = Math.cos(angle) * force * 20;
                const moveY = Math.sin(angle) * force * 20;
                
                icon.style.transform = `translate(${moveX}px, ${moveY}px)`;
                icon.style.opacity = 0.3;
            } else {
                icon.style.transform = 'translate(0, 0)';
                icon.style.opacity = 0.1;
            }
        });
    }

    initWeatherSimulation() {
        // Check current theme and environmental conditions
        this.updateWeatherEffects();
        
        // Update weather based on theme changes
        document.addEventListener('themeChanged', (e) => {
            this.updateWeatherEffects();
        });
    }

    updateWeatherEffects() {
        const isWaterTheme = document.body.classList.contains('water-theme');
        
        // Clear existing weather elements
        this.clearWeatherElements();
        
        if (isWaterTheme) {
            this.createRainEffect();
        } else {
            // For air theme, create pollution particles if AQI is high
            this.createPollutionEffect();
        }
    }

    createRainEffect() {
        const rainDropCount = 15;
        
        for (let i = 0; i < rainDropCount; i++) {
            setTimeout(() => {
                this.createRainDrop();
            }, i * 200);
        }
        
        // Continue creating rain drops
        this.rainInterval = setInterval(() => {
            if (document.body.classList.contains('water-theme')) {
                this.createRainDrop();
            }
        }, 300);
    }

    createRainDrop() {
        const drop = document.createElement('div');
        drop.className = 'rain-drop';
        drop.style.left = Math.random() * window.innerWidth + 'px';
        drop.style.animationDuration = (0.5 + Math.random() * 0.5) + 's';
        
        this.weatherOverlay.appendChild(drop);
        
        setTimeout(() => {
            if (drop.parentNode) {
                drop.parentNode.removeChild(drop);
            }
        }, 1000);
    }

    createPollutionEffect() {
        // Get AQI value from the page
        const aqiElement = document.querySelector('[data-target]');
        const aqi = aqiElement ? parseInt(aqiElement.getAttribute('data-target')) : 0;
        
        // Create more pollution particles for higher AQI
        const particleCount = Math.min(Math.floor(aqi / 50), 20);
        
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                this.createPollutionParticle();
            }, i * 400);
        }
        
        this.pollutionInterval = setInterval(() => {
            if (!document.body.classList.contains('water-theme')) {
                this.createPollutionParticle();
            }
        }, 800);
    }

    createPollutionParticle() {
        const particle = document.createElement('div');
        particle.className = 'pollution-particle';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = Math.random() * window.innerHeight + 'px';
        particle.style.animationDuration = (6 + Math.random() * 4) + 's';
        
        this.weatherOverlay.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000);
    }

    clearWeatherElements() {
        if (this.rainInterval) {
            clearInterval(this.rainInterval);
        }
        if (this.pollutionInterval) {
            clearInterval(this.pollutionInterval);
        }
        
        // Clear existing weather elements
        const rainDrops = this.weatherOverlay.querySelectorAll('.rain-drop');
        const pollutionParticles = this.weatherOverlay.querySelectorAll('.pollution-particle');
        
        rainDrops.forEach(drop => drop.remove());
        pollutionParticles.forEach(particle => particle.remove());
    }

    startAnimationLoop() {
        // Periodically refresh floating icons positions
        setInterval(() => {
            this.repositionFloatingIcons();
        }, 30000); // Every 30 seconds
    }

    repositionFloatingIcons() {
        this.floatingIcons.forEach(icon => {
            // Smoothly move to new random position
            const newX = Math.random() * (window.innerWidth - 50);
            const newY = Math.random() * (window.innerHeight - 50);
            
            icon.style.transition = 'all 3s ease-in-out';
            icon.style.left = newX + 'px';
            icon.style.top = newY + 'px';
            
            setTimeout(() => {
                icon.style.transition = '';
            }, 3000);
        });
    }

    // Handle window resize
    handleResize() {
        // Reposition elements on window resize
        this.floatingIcons.forEach(icon => {
            const currentLeft = parseInt(icon.style.left);
            const currentTop = parseInt(icon.style.top);
            
            if (currentLeft > window.innerWidth) {
                icon.style.left = (window.innerWidth - 50) + 'px';
            }
            if (currentTop > window.innerHeight) {
                icon.style.top = (window.innerHeight - 50) + 'px';
            }
        });
    }
}

// Initialize interactive background when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const interactiveBackground = new InteractiveBackground();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        interactiveBackground.handleResize();
    });
    
    // Add to global scope for debugging
    window.interactiveBackground = interactiveBackground;
});

// Add some CSS for better performance
const style = document.createElement('style');
style.textContent = `
    .live-background-elements * {
        will-change: transform, opacity;
    }
    
    .mouse-trail {
        will-change: transform, opacity;
    }
    
    .floating-icon {
        will-change: transform, opacity;
    }
    
    .rain-drop, .pollution-particle {
        will-change: transform;
    }
`;
document.head.appendChild(style);