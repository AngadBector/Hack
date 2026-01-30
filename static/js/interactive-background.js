// INNOVENGERS - Simple Interactive Background Effects

class InteractiveBackground {
    constructor() {
        this.init();
    }

    init() {
        // Simple initialization - just basic particle effects
        console.log('Simple interactive background initialized');
    }
}

// Initialize simple background when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const interactiveBackground = new InteractiveBackground();
    
    // Add to global scope for debugging
    window.interactiveBackground = interactiveBackground;
});