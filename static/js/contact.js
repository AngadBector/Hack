// INNOVENGERS - Contact & Support JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initFAQs();
    initModals();
});

// Emergency Functions
function callEmergency(number) {
    if (confirm(`Call emergency number ${number}?`)) {
        window.location.href = `tel:${number}`;
    }
}

function reportEmergency() {
    if (!window.INNOVENGERS.isLoggedIn()) {
        showNotification('Please login to report emergencies', 'info');
        window.location.href = '/login';
        return;
    }
    
    showNotification('Redirecting to emergency report form...', 'info');
    setTimeout(() => {
        window.location.href = '/public-input?category=emergency';
    }, 1000);
}

function findNearbyHospital() {
    showNotification('Opening hospital locator...', 'info');
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const url = `https://www.google.com/maps/search/hospitals+near+me/@${lat},${lng},15z`;
                window.open(url, '_blank');
            },
            (error) => {
                console.error('Geolocation error:', error);
                // Fallback to general hospital search
                window.open('https://www.google.com/maps/search/hospitals+near+me', '_blank');
            }
        );
    } else {
        // Fallback for browsers without geolocation
        window.open('https://www.google.com/maps/search/hospitals+near+me', '_blank');
    }
}

// Pollution Control Board Functions
function contactBoard(boardId) {
    const boards = {
        'cpcb': {
            name: 'Central Pollution Control Board',
            phone: '011-43102030',
            email: 'cpcb@nic.in',
            website: 'https://cpcb.nic.in',
            address: 'Parivesh Bhawan, East Arjun Nagar, Delhi 110032'
        },
        'dpcc': {
            name: 'Delhi Pollution Control Committee',
            phone: '011-22305792',
            email: 'dpcc@nic.in',
            website: 'https://dpcc.delhigovt.nic.in',
            address: '4th Floor, ISBT Building, Kashmere Gate, Delhi 110006'
        }
    };
    
    const board = boards[boardId] || boards['cpcb'];
    
    const modalBody = document.getElementById('contactModalBody');
    modalBody.innerHTML = `
        <div class="contact-details">
            <h3>${board.name}</h3>
            <div class="contact-info">
                <div class="contact-item">
                    <strong>📞 Phone:</strong>
                    <a href="tel:${board.phone}">${board.phone}</a>
                </div>
                <div class="contact-item">
                    <strong>📧 Email:</strong>
                    <a href="mailto:${board.email}">${board.email}</a>
                </div>
                <div class="contact-item">
                    <strong>🌐 Website:</strong>
                    <a href="${board.website}" target="_blank">${board.website}</a>
                </div>
                <div class="contact-item">
                    <strong>📍 Address:</strong>
                    <span>${board.address}</span>
                </div>
            </div>
            <div class="contact-actions">
                <button class="btn btn-primary" onclick="window.location.href='tel:${board.phone}'">
                    📞 Call Now
                </button>
                <button class="btn btn-outline" onclick="window.location.href='mailto:${board.email}'">
                    📧 Send Email
                </button>
                <button class="btn btn-outline" onclick="window.open('${board.website}', '_blank')">
                    🌐 Visit Website
                </button>
            </div>
        </div>
    `;
    
    openModal('contactModal');
}

function fileComplaint(boardId) {
    if (!window.INNOVENGERS.isLoggedIn()) {
        showNotification('Please login to file complaints', 'info');
        window.location.href = '/login';
        return;
    }
    
    showNotification('Redirecting to complaint form...', 'info');
    setTimeout(() => {
        window.location.href = '/public-input?type=complaint';
    }, 1000);
}

// NGO Functions
function contactNGO(ngoId) {
    const ngos = {
        'cse': {
            name: 'Centre for Science and Environment',
            phone: '011-40616000',
            email: 'cse@cseindia.org',
            website: 'https://cseindia.org',
            description: 'Leading environmental research and advocacy organization'
        },
        'greenpeace': {
            name: 'Greenpeace India',
            phone: '080-41154861',
            email: 'supporter.services.in@greenpeace.org',
            website: 'https://greenpeace.org/india',
            description: 'Global environmental campaigning organization'
        }
    };
    
    const ngo = ngos[ngoId] || ngos['cse'];
    
    const modalBody = document.getElementById('contactModalBody');
    modalBody.innerHTML = `
        <div class="contact-details">
            <h3>${ngo.name}</h3>
            <p>${ngo.description}</p>
            <div class="contact-info">
                <div class="contact-item">
                    <strong>📞 Phone:</strong>
                    <a href="tel:${ngo.phone}">${ngo.phone}</a>
                </div>
                <div class="contact-item">
                    <strong>📧 Email:</strong>
                    <a href="mailto:${ngo.email}">${ngo.email}</a>
                </div>
                <div class="contact-item">
                    <strong>🌐 Website:</strong>
                    <a href="${ngo.website}" target="_blank">${ngo.website}</a>
                </div>
            </div>
            <div class="involvement-options">
                <h4>Ways to Get Involved:</h4>
                <ul>
                    <li>🤝 Volunteer for environmental campaigns</li>
                    <li>💝 Make a donation to support their work</li>
                    <li>📢 Share their campaigns on social media</li>
                    <li>📚 Attend their workshops and events</li>
                    <li>📝 Subscribe to their newsletter</li>
                </ul>
            </div>
            <div class="contact-actions">
                <button class="btn btn-primary" onclick="window.location.href='tel:${ngo.phone}'">
                    📞 Call Now
                </button>
                <button class="btn btn-outline" onclick="window.location.href='mailto:${ngo.email}'">
                    📧 Send Email
                </button>
                <button class="btn btn-outline" onclick="window.open('${ngo.website}', '_blank')">
                    🌐 Visit Website
                </button>
            </div>
        </div>
    `;
    
    openModal('contactModal');
}

function donateToNGO(ngoId) {
    showNotification('Redirecting to donation page...', 'info');
    
    const donationUrls = {
        'cse': 'https://cseindia.org/donate',
        'greenpeace': 'https://supporter.greenpeace.org/in/donate'
    };
    
    const url = donationUrls[ngoId] || donationUrls['cse'];
    
    setTimeout(() => {
        window.open(url, '_blank');
    }, 1000);
}

// Support Functions
function openLiveChat() {
    showNotification('Opening live chat...', 'info');
    
    // In a real application, this would integrate with a chat service like Intercom, Zendesk, etc.
    setTimeout(() => {
        alert('Live Chat: Hello! Welcome to INNOVENGERS support. How can we help you today?\n\n(This is a demo - in the real app, this would open a live chat widget)');
    }, 1000);
}

function composeEmail() {
    const subject = encodeURIComponent('INNOVENGERS Support Request');
    const body = encodeURIComponent(`Hello INNOVENGERS Support Team,

I need assistance with:

[Please describe your issue or question here]

Best regards,
[Your Name]`);
    
    window.location.href = `mailto:support@innovengers.org?subject=${subject}&body=${body}`;
}

function openHelpCenter() {
    showNotification('Opening help center...', 'info');
    
    // In a real application, this would redirect to a comprehensive help center
    setTimeout(() => {
        alert('Help Center: This would open a comprehensive help center with:\n\n• Getting Started Guide\n• How to Report Issues\n• Understanding Rewards System\n• Account Management\n• Technical Troubleshooting\n• Community Guidelines\n\n(This is a demo - in the real app, this would be a full help portal)');
    }, 1000);
}

// Contact Form Functions
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', submitContactForm);
    }
}

function submitContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Validate form
    if (!validateContactForm(form)) {
        return;
    }
    
    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Mock successful submission
        showNotification('Message sent successfully! We\'ll respond within 24 hours.', 'success');
        form.reset();
        
        // Restore button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // In real app, this would send data to backend
        console.log('Contact form data:', Object.fromEntries(formData));
    }, 2000);
}

function validateContactForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        const errorElement = field.parentNode.querySelector('.form-error');
        
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            
            if (!errorElement) {
                const error = document.createElement('div');
                error.className = 'form-error';
                error.textContent = 'This field is required';
                error.style.color = 'var(--hazardous)';
                error.style.fontSize = 'var(--font-size-xs)';
                error.style.marginTop = 'var(--spacing-xs)';
                field.parentNode.appendChild(error);
            }
        } else {
            field.classList.remove('error');
            if (errorElement) {
                errorElement.remove();
            }
        }
    });
    
    return isValid;
}

// FAQ Functions
function initFAQs() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            toggleFAQ(this);
        });
    });
}

function toggleFAQ(questionElement) {
    const faqItem = questionElement.parentNode;
    const isActive = faqItem.classList.contains('active');
    
    // Close all other FAQs
    document.querySelectorAll('.faq-item.active').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    if (isActive) {
        faqItem.classList.remove('active');
    } else {
        faqItem.classList.add('active');
    }
}

// Modal Management
function initModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal-close');

    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal.id);
        });
    });

    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add animation
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Utility Functions
function showNotification(message, type = 'info') {
    if (window.INNOVENGERS && window.INNOVENGERS.showNotification) {
        window.INNOVENGERS.showNotification(message, type);
    } else {
        // Fallback notification
        alert(message);
    }
}

// Scroll-triggered Animations
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.emergency-card, .pcb-card, .ngo-card, .support-card, .faq-item');
    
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

// Add CSS for animations and form styling
const style = document.createElement('style');
style.textContent = `
    .loading-spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: var(--white);
        animation: spin 1s ease-in-out infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    .form-input.error,
    .form-select.error,
    .form-textarea.error {
        border-color: var(--hazardous);
        box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.2);
    }
    
    .contact-details {
        text-align: center;
    }
    
    .contact-details h3 {
        color: var(--theme-accent);
        margin-bottom: 1rem;
    }
    
    .contact-details p {
        opacity: 0.9;
        margin-bottom: 1.5rem;
    }
    
    .contact-info {
        text-align: left;
        margin: 1.5rem 0;
    }
    
    .contact-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
        font-size: 0.875rem;
    }
    
    .contact-item strong {
        min-width: 80px;
        color: var(--theme-accent);
    }
    
    .contact-item a {
        color: var(--white);
        text-decoration: none;
    }
    
    .contact-item a:hover {
        color: var(--theme-accent);
    }
    
    .involvement-options {
        margin: 1.5rem 0;
        text-align: left;
    }
    
    .involvement-options h4 {
        color: var(--theme-accent);
        margin-bottom: 1rem;
    }
    
    .involvement-options ul {
        list-style: none;
        padding: 0;
    }
    
    .involvement-options li {
        margin-bottom: 0.5rem;
        font-size: 0.875rem;
        opacity: 0.9;
    }
    
    .contact-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 1.5rem;
        flex-wrap: wrap;
    }
    
    .contact-actions .btn {
        flex: 1;
        min-width: 120px;
    }
`;
document.head.appendChild(style);