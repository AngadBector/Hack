// Debug version of eco-popup that ALWAYS shows
console.log('🐛 Debug Eco Popup loaded');

// Clear any existing popup state
localStorage.removeItem('innovengers-eco-popup-seen');
localStorage.removeItem('innovengers-eco-popup-date');

// Force show popup after 2 seconds
setTimeout(() => {
    console.log('🚀 Debug: Force showing eco popup...');
    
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
    
    // Create popup HTML
    const popupHTML = `
        <div class="eco-popup-overlay show" id="debugEcoPopup" style="z-index: 99999;">
            <div class="eco-popup" role="dialog">
                <div class="eco-popup-header">
                    <button class="eco-popup-close" onclick="closeDebugPopup()">
                        <i class="fas fa-times"></i>
                    </button>
                    <h2 class="eco-popup-title">
                        <i class="fas fa-leaf"></i>
                        Environmental Awareness (DEBUG)
                    </h2>
                    <p class="eco-popup-subtitle">Making a difference, one step at a time</p>
                </div>
                
                <div class="eco-popup-content">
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
                            <img src="/static/images/${sponsor.logo}" alt="${sponsor.name}" class="sponsor-logo" 
                                 onerror="this.style.display='none'">
                            <div class="sponsor-info">
                                <h4>${sponsor.name}</h4>
                                <p>${sponsor.tagline}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="countdown-section">
                        <div class="countdown-text">Debug Mode - Popup Working!</div>
                        <div class="countdown-timer">
                            <div class="countdown-circle">
                                <span id="debugCountdown">5</span>
                            </div>
                            <span>seconds</span>
                        </div>
                    </div>
                    
                    <div class="eco-actions">
                        <button class="eco-btn eco-btn-primary" onclick="closeDebugPopup()">
                            <i class="fas fa-check"></i>
                            It's Working!
                        </button>
                        <button class="eco-btn eco-btn-secondary" onclick="closeDebugPopup()">
                            <i class="fas fa-times"></i>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove any existing popup
    const existing = document.getElementById('debugEcoPopup');
    if (existing) existing.remove();
    
    // Add popup to page
    document.body.insertAdjacentHTML('beforeend', popupHTML);
    
    console.log('✅ Debug popup created and displayed');
    
    // Start countdown
    let countdown = 5;
    const countdownEl = document.getElementById('debugCountdown');
    const countdownInterval = setInterval(() => {
        countdown--;
        if (countdownEl) {
            countdownEl.textContent = countdown;
        }
        if (countdown <= 0) {
            clearInterval(countdownInterval);
            closeDebugPopup();
        }
    }, 1000);
    
}, 2000);

function closeDebugPopup() {
    const popup = document.getElementById('debugEcoPopup');
    if (popup) {
        popup.classList.add('closing');
        setTimeout(() => {
            popup.remove();
            console.log('✅ Debug popup closed');
        }, 300);
    }
}

// Add to window for manual testing
window.showDebugEcoPopup = () => {
    console.log('🚀 Manual debug popup trigger');
    // Trigger the popup code above
    setTimeout(() => {
        const event = new Event('load');
        window.dispatchEvent(event);
    }, 100);
};

console.log('🐛 Debug eco popup will show in 2 seconds...');
console.log('💡 Run showDebugEcoPopup() to show manually');