// Reset Eco Popup Script
// Run this in browser console to reset and show the popup

console.log('🔄 Resetting Eco Popup...');

// Clear localStorage
localStorage.removeItem('innovengers-eco-popup-seen');
localStorage.removeItem('innovengers-eco-popup-date');

console.log('✅ localStorage cleared');

// Force show popup if EcoPopup class is available
if (typeof EcoPopup !== 'undefined') {
    console.log('🌱 EcoPopup class found, forcing display...');
    EcoPopup.showTestPopup();
} else {
    console.log('❌ EcoPopup class not found');
    console.log('Available on window:', Object.keys(window).filter(key => key.toLowerCase().includes('eco')));
}

// Alternative: Create popup manually
function forceShowEcoPopup() {
    console.log('🚀 Creating popup manually...');
    
    const sponsors = [
        { name: 'EcoTech Solutions', tagline: 'Clean Technology for Tomorrow', logo: 'sponsor-1.png', focus: 'air' },
        { name: 'GreenWave Energy', tagline: 'Renewable Energy Solutions', logo: 'sponsor-2.png', focus: 'air' },
        { name: 'CleanAir Industries', tagline: 'Pure Air for Everyone', logo: 'sponsor-3.png', focus: 'air' },
        { name: 'PureDrop Water', tagline: 'Crystal Clear Water Systems', logo: 'sponsor-4.png', focus: 'water' },
        { name: 'SolarLeaf Corp', tagline: 'Solar Power & Green Living', logo: 'sponsor-5.png', focus: 'air' },
        { name: 'AquaGreen Tech', tagline: 'Water Purification Experts', logo: 'sponsor-6.png', focus: 'water' }
    ];
    
    const messages = {
        air: {
            title: 'Breathe Clean, Live Green',
            content: 'Every breath matters. Join millions in the fight for cleaner air and a healthier planet.',
            stats: [
                { icon: '🌱', number: '2.5M+', label: 'Trees Planted' },
                { icon: '💨', number: '40%', label: 'Air Quality Improved' }
            ]
        },
        water: {
            title: 'Pure Water, Pure Life',
            content: 'Clean water is a human right. Together, we can ensure safe water access for all communities.',
            stats: [
                { icon: '💧', number: '1M+', label: 'Liters Purified' },
                { icon: '🌊', number: '500+', label: 'Communities Served' }
            ]
        }
    };
    
    // Select random sponsor
    const sponsor = sponsors[Math.floor(Math.random() * sponsors.length)];
    const message = messages[sponsor.focus];
    
    // Remove existing popup if any
    const existing = document.getElementById('ecoPopupOverlay');
    if (existing) {
        existing.remove();
    }
    
    // Create popup HTML
    const popupHTML = `
        <div class="eco-popup-overlay" id="ecoPopupOverlay">
            <div class="eco-popup" role="dialog" aria-labelledby="ecoPopupTitle" aria-describedby="ecoPopupContent">
                <div class="eco-popup-header">
                    <button class="eco-popup-close" id="ecoPopupClose" aria-label="Close popup">
                        <i class="fas fa-times"></i>
                    </button>
                    <h2 class="eco-popup-title" id="ecoPopupTitle">
                        <i class="fas fa-leaf"></i>
                        Environmental Awareness
                    </h2>
                    <p class="eco-popup-subtitle">Making a difference, one step at a time</p>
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
                        <div class="sponsor-label">Proudly Supported By</div>
                        <div class="sponsor-content">
                            <img src="/static/images/${sponsor.logo}" alt="${sponsor.name}" class="sponsor-logo">
                            <div class="sponsor-info">
                                <h4>${sponsor.name}</h4>
                                <p>${sponsor.tagline}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="countdown-section">
                        <div class="countdown-text">Manual test popup - click to close</div>
                        <div class="countdown-timer">
                            <div class="countdown-circle">
                                <span>✓</span>
                            </div>
                            <span>Working!</span>
                        </div>
                    </div>
                    
                    <div class="eco-actions">
                        <button class="eco-btn eco-btn-primary" id="learnMoreBtn">
                            <i class="fas fa-info-circle"></i>
                            Learn More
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
    const overlay = document.getElementById('ecoPopupOverlay');
    
    // Add event listeners
    document.getElementById('ecoPopupClose').addEventListener('click', () => closeManualPopup());
    document.getElementById('closeNowBtn').addEventListener('click', () => closeManualPopup());
    document.getElementById('learnMoreBtn').addEventListener('click', () => {
        closeManualPopup();
        console.log('Learn More clicked - would scroll to environmental section');
    });
    
    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeManualPopup();
        }
    });
    
    // Show popup with animation
    setTimeout(() => {
        overlay.classList.add('show');
    }, 100);
    
    console.log('✅ Manual popup created and displayed');
}

function closeManualPopup() {
    const overlay = document.getElementById('ecoPopupOverlay');
    if (overlay) {
        overlay.classList.add('closing');
        setTimeout(() => {
            overlay.remove();
            console.log('✅ Manual popup closed');
        }, 300);
    }
}

// Try to show popup
setTimeout(() => {
    forceShowEcoPopup();
}, 1000);

console.log('🌱 Reset script loaded. Popup should appear in 1 second.');
console.log('💡 If popup doesn\'t appear, run forceShowEcoPopup() manually.');