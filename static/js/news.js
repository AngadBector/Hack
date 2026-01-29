// INNOVENGERS - News & Awareness JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initNewsFilters();
    initModals();
    initNewsletterForm();
});

// News Filtering
function initNewsFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const newsCards = document.querySelectorAll('[data-category]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active filter
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter news items
            newsCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.3s ease';
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Scroll to relevant section
            if (category !== 'all') {
                const section = document.getElementById(category);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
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

// Article Functions
function readArticle(articleId) {
    // Mock article data - in real app, this would fetch from API
    const articles = {
        '1': {
            title: 'Delhi Air Quality Improves After Rain',
            content: `
                <div class="article-content">
                    <img src="/static/images/delhi-air.jpg" alt="Delhi Air Quality" style="width: 100%; border-radius: 8px; margin-bottom: 20px;">
                    <p>Recent rainfall in Delhi has brought much-needed relief to residents struggling with poor air quality. The Air Quality Index (AQI) dropped from hazardous levels of 450+ to moderate levels of 150-200 across most monitoring stations.</p>
                    
                    <h4>Key Improvements:</h4>
                    <ul>
                        <li>PM2.5 levels reduced by 60% in 24 hours</li>
                        <li>Visibility improved from 50m to 2km</li>
                        <li>Hospital admissions for respiratory issues decreased by 30%</li>
                    </ul>
                    
                    <h4>Expert Opinion:</h4>
                    <blockquote>
                        "While the rain provides temporary relief, we need sustained efforts to combat air pollution. This includes stricter emission controls and better waste management."
                        <cite>- Dr. Priya Sharma, Environmental Scientist</cite>
                    </blockquote>
                    
                    <h4>What Citizens Can Do:</h4>
                    <ul>
                        <li>Use public transportation or electric vehicles</li>
                        <li>Avoid burning waste or firecrackers</li>
                        <li>Plant more trees in your locality</li>
                        <li>Report pollution violations to authorities</li>
                    </ul>
                </div>
            `,
            source: 'Environmental Times',
            date: '2024-01-28',
            author: 'Rahul Kumar'
        }
    };
    
    const article = articles[articleId] || {
        title: 'Article Not Found',
        content: '<p>Sorry, this article is not available at the moment.</p>',
        source: 'INNOVENGERS',
        date: new Date().toISOString().split('T')[0]
    };
    
    const modalBody = document.getElementById('articleModalBody');
    modalBody.innerHTML = `
        <div class="article-header">
            <h2>${article.title}</h2>
            <div class="article-meta">
                <span>📅 ${article.date}</span>
                <span>📰 ${article.source}</span>
                ${article.author ? `<span>✍️ ${article.author}</span>` : ''}
            </div>
        </div>
        ${article.content}
        <div class="article-actions">
            <button class="btn btn-primary" onclick="shareArticle('${articleId}', '${article.title}')">
                📤 Share Article
            </button>
            <button class="btn btn-outline" onclick="reportIssue('${articleId}')">
                📝 Report Similar Issue
            </button>
        </div>
    `;
    
    openModal('articleModal');
}

function shareArticle(articleId, title) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: `Check out this environmental news: ${title}`,
            url: `${window.location.origin}/news#article-${articleId}`
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback - copy to clipboard
        const url = `${window.location.origin}/news#article-${articleId}`;
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Article link copied to clipboard!', 'success');
        }).catch(() => {
            showNotification('Unable to copy link', 'error');
        });
    }
}

// Success Story Functions
function getInspired(storyId) {
    showNotification('Opening inspiration details...', 'info');
    // In real app, this would show detailed success story
    setTimeout(() => {
        alert(`Success Story #${storyId}: This would show detailed information about how this environmental success was achieved, including step-by-step process, challenges faced, and lessons learned.`);
    }, 500);
}

function replicateProject(storyId) {
    if (!window.INNOVENGERS.isLoggedIn()) {
        showNotification('Please login to replicate projects', 'info');
        window.location.href = '/login';
        return;
    }
    
    showNotification('Redirecting to project replication guide...', 'info');
    // In real app, this would redirect to a detailed guide
    setTimeout(() => {
        window.location.href = '/rewards#tasks';
    }, 1000);
}

// Government Initiative Functions
function learnMore(initiativeId) {
    showNotification('Loading government initiative details...', 'info');
    // In real app, this would show detailed government initiative info
    setTimeout(() => {
        alert(`Government Initiative #${initiativeId}: This would show comprehensive details about the government program, including budget allocation, timeline, implementation strategy, and how citizens can participate.`);
    }, 500);
}

function trackProgress(initiativeId) {
    showNotification('Opening progress tracker...', 'info');
    // In real app, this would show a progress dashboard
    setTimeout(() => {
        alert(`Progress Tracker for Initiative #${initiativeId}: This would display real-time progress metrics, milestones achieved, budget utilization, and impact measurements.`);
    }, 500);
}

// Alert Functions
function viewAlertDetails(alertId) {
    showNotification('Loading alert details...', 'info');
    // In real app, this would show detailed alert information
    setTimeout(() => {
        alert(`Environmental Alert #${alertId}: This would show comprehensive alert details including affected areas, severity levels, health recommendations, and real-time updates.`);
    }, 500);
}

function reportSimilar(alertId) {
    if (!window.INNOVENGERS.isLoggedIn()) {
        showNotification('Please login to report issues', 'info');
        window.location.href = '/login';
        return;
    }
    
    showNotification('Redirecting to report submission...', 'info');
    setTimeout(() => {
        window.location.href = '/public-input';
    }, 1000);
}

function reportIssue(articleId) {
    if (!window.INNOVENGERS.isLoggedIn()) {
        showNotification('Please login to report issues', 'info');
        window.location.href = '/login';
        return;
    }
    
    showNotification('Redirecting to issue reporting...', 'info');
    setTimeout(() => {
        window.location.href = '/public-input';
    }, 1000);
}

// Newsletter Functions
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', subscribeNewsletter);
    }
}

function subscribeNewsletter(event) {
    event.preventDefault();
    
    const form = event.target;
    const email = form.querySelector('input[type="email"]').value;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Subscribing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Mock subscription success
        showNotification(`Successfully subscribed ${email} to environmental newsletter!`, 'success');
        form.reset();
        
        // Restore button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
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
    const animateElements = document.querySelectorAll('.news-card, .success-card, .government-card, .alert-card, .user-report-card');
    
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

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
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
    
    .article-header {
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--glass-border);
    }
    
    .article-header h2 {
        color: var(--theme-accent);
        margin-bottom: 1rem;
    }
    
    .article-meta {
        display: flex;
        gap: 1rem;
        font-size: 0.875rem;
        opacity: 0.8;
        flex-wrap: wrap;
    }
    
    .article-content {
        line-height: 1.7;
        margin-bottom: 2rem;
    }
    
    .article-content h4 {
        color: var(--theme-accent);
        margin: 1.5rem 0 1rem;
    }
    
    .article-content ul {
        margin: 1rem 0;
        padding-left: 1.5rem;
    }
    
    .article-content li {
        margin-bottom: 0.5rem;
    }
    
    .article-content blockquote {
        background: rgba(255, 255, 255, 0.05);
        border-left: 4px solid var(--theme-accent);
        padding: 1rem;
        margin: 1.5rem 0;
        border-radius: 0.5rem;
    }
    
    .article-content cite {
        display: block;
        margin-top: 0.5rem;
        font-style: italic;
        opacity: 0.8;
    }
    
    .article-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
        padding-top: 1rem;
        border-top: 1px solid var(--glass-border);
        flex-wrap: wrap;
    }
`;
document.head.appendChild(style);