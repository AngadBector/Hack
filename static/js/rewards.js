// INNOVENGERS - Rewards & Tasks JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initTaskFilters();
    initModals();
    initLeaderboardFilters();
    initThemeAwareTasks();
    initTaskActions();
});

// Initialize task action buttons
function initTaskActions() {
    document.addEventListener('click', function(e) {
        const button = e.target.closest('[data-action]');
        if (!button) return;
        
        const action = button.getAttribute('data-action');
        const taskId = button.getAttribute('data-task-id');
        const taskTitle = button.getAttribute('data-task-title');
        const rewardId = button.getAttribute('data-reward-id');
        const rewardName = button.getAttribute('data-reward-name');
        const pointsCost = button.getAttribute('data-points-cost');
        const modal = button.getAttribute('data-modal');
        
        switch(action) {
            case 'start':
                startTask(taskId, taskTitle);
                break;
            case 'complete':
                completeTask(taskId, taskTitle);
                break;
            case 'join-water-conservation':
                joinWaterConservation();
                break;
            case 'start-success-story':
                startSuccessStoryTask();
                break;
            case 'claim-reward':
                claimReward(rewardId, rewardName, pointsCost);
                break;
            case 'close-modal':
                closeModal(modal);
                break;
            case 'confirm-water-conservation':
                confirmWaterConservation();
                break;
            case 'submit-success-story':
                submitSuccessStory();
                break;
        }
    });
}

// Theme-aware task filtering
function initThemeAwareTasks() {
    // Get current theme from localStorage
    const currentTheme = localStorage.getItem('innovengers-theme') || 'air';
    filterTasksByTheme(currentTheme);
    
    // Listen for theme changes
    window.addEventListener('storage', function(e) {
        if (e.key === 'innovengers-theme') {
            filterTasksByTheme(e.newValue || 'air');
        }
    });
    
    // Also check for theme changes via custom event
    document.addEventListener('themeChanged', function(e) {
        filterTasksByTheme(e.detail.theme);
    });
}

function filterTasksByTheme(theme) {
    const taskCards = document.querySelectorAll('.task-card');
    
    taskCards.forEach(card => {
        const taskId = card.dataset.taskId;
        const taskCategory = card.dataset.category;
        
        // Handle the theme-specific task (ID 5 for air, ID 11 for water)
        if (taskId === '5') {
            // Air Quality Survey - show only in air theme
            if (theme === 'air') {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        } else if (taskId === '11') {
            // Water Quality Testing - show only in water theme
            if (theme === 'water') {
                card.style.display = 'block';
                // Update the task ID to 5 for consistency in form submissions
                card.dataset.taskId = '5';
                const startBtn = card.querySelector('.btn-primary');
                if (startBtn) {
                    startBtn.setAttribute('data-task-id', '5');
                }
            } else {
                card.style.display = 'none';
            }
        } else if (taskCategory === 'water') {
            // Hide all water-category tasks in air theme
            if (theme === 'air') {
                card.style.display = 'none';
            } else {
                card.style.display = 'block';
            }
        } else if (taskCategory === 'air') {
            // Hide all air-category tasks in water theme
            if (theme === 'water') {
                card.style.display = 'none';
            } else {
                card.style.display = 'block';
            }
        }
        // Community and waste tasks remain visible in both themes
    });
    
    // Update task categories based on theme
    updateTaskCategoriesForTheme(theme);
}

function updateTaskCategoriesForTheme(theme) {
    // Update theme-specific filter button visibility
    const airFilters = document.querySelectorAll('.air-theme-filter');
    const waterFilters = document.querySelectorAll('.water-theme-filter');
    
    if (theme === 'water') {
        // Hide air quality filters, show water conservation filters
        airFilters.forEach(filter => filter.style.display = 'none');
        waterFilters.forEach(filter => filter.style.display = 'inline-block');
    } else {
        // Show air quality filters, hide water conservation filters
        airFilters.forEach(filter => filter.style.display = 'inline-block');
        waterFilters.forEach(filter => filter.style.display = 'none');
    }
    
    // Reset active filter to "All Tasks" when theme changes
    const filterBtns = document.querySelectorAll('.filter-btn');
    const allTasksBtn = document.querySelector('.filter-btn[data-category="all"]');
    
    filterBtns.forEach(btn => btn.classList.remove('active'));
    if (allTasksBtn) {
        allTasksBtn.classList.add('active');
    }
    
    // Show all visible tasks
    const taskCards = document.querySelectorAll('.task-card');
    taskCards.forEach(card => {
        if (card.style.display !== 'none') {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.3s ease';
        }
    });
}

// Task Filtering
function initTaskFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const taskCards = document.querySelectorAll('.task-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active filter
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Get current theme
            const currentTheme = localStorage.getItem('innovengers-theme') || 'air';
            
            // Filter tasks
            taskCards.forEach(card => {
                const cardCategory = card.dataset.category;
                const taskId = card.dataset.taskId;
                
                // First check if task should be visible based on theme
                let themeVisible = true;
                
                if (currentTheme === 'air') {
                    // In air theme, hide water-category tasks
                    if (cardCategory === 'water') {
                        themeVisible = false;
                    }
                    // Show air-specific task (ID 5)
                    if (taskId === '5') {
                        themeVisible = true;
                    }
                    // Hide water-specific task (ID 11)
                    if (taskId === '11') {
                        themeVisible = false;
                    }
                } else if (currentTheme === 'water') {
                    // In water theme, hide air-category tasks
                    if (cardCategory === 'air') {
                        themeVisible = false;
                    }
                    // Hide air-specific task (ID 5)
                    if (taskId === '5') {
                        themeVisible = false;
                    }
                    // Show water-specific task (ID 11)
                    if (taskId === '11') {
                        themeVisible = true;
                    }
                }
                
                // Then check category filter
                const categoryMatch = (category === 'all' || cardCategory === category);
                
                // Show task only if both theme and category conditions are met
                if (themeVisible && categoryMatch) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.3s ease';
                } else {
                    card.style.display = 'none';
                }
            });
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

// Task completion with photo proof
function completeTask(taskId, taskTitle) {
    if (!taskId || !taskTitle) {
        showNotification('Invalid task information', 'error');
        return;
    }

    // Show task completion modal
    const modalBody = document.getElementById('taskModalBody');
    modalBody.innerHTML = `
        <div class="task-completion">
            <div class="completion-icon">✅</div>
            <h4>Complete Task: ${taskTitle}</h4>
            <p>Upload proof photos and describe what you accomplished to complete this environmental task.</p>
            
            <form id="taskCompletionForm" enctype="multipart/form-data">
                <input type="hidden" name="task_id" value="${taskId}">
                
                <div class="form-group">
                    <label class="form-label">Upload Proof Photos *</label>
                    <input type="file" name="proof_photos" multiple accept="image/*" required 
                           class="form-input" id="proofPhotos">
                    <small class="form-help">Upload clear photos showing your environmental action (before/after shots, process photos, impact documentation)</small>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Completion Notes</label>
                    <textarea name="completion_notes" class="form-textarea" rows="4" 
                              placeholder="Describe what you accomplished, challenges faced, and impact achieved..."></textarea>
                </div>
                
                <div class="photo-preview" id="photoPreview"></div>
            </form>
            
            <div class="modal-actions">
                <button class="btn btn-outline" onclick="closeModal('taskModal')">Cancel</button>
                <button class="btn btn-primary" onclick="submitTaskCompletion()">
                    ✅ Submit Completion
                </button>
            </div>
        </div>
    `;
    
    // Add photo preview functionality
    const photoInput = document.getElementById('proofPhotos');
    photoInput.addEventListener('change', function(e) {
        const preview = document.getElementById('photoPreview');
        preview.innerHTML = '';
        
        Array.from(e.target.files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.style.cssText = 'width: 100px; height: 100px; object-fit: cover; border-radius: 8px; margin: 5px;';
                    preview.appendChild(img);
                };
                reader.readAsDataURL(file);
            }
        });
    });
    
    openModal('taskModal');
}

function submitTaskCompletion() {
    const form = document.getElementById('taskCompletionForm');
    const formData = new FormData(form);
    const submitBtn = document.querySelector('#taskModal .btn-primary');
    
    // Validate photos
    const photos = formData.getAll('proof_photos');
    if (photos.length === 0 || photos[0].size === 0) {
        showNotification('Please upload at least one proof photo', 'error');
        return;
    }
    
    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Submitting...';
    submitBtn.disabled = true;
    
    // Submit task completion
    fetch('/submit-task-completion', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(`Task completed successfully! You earned ${data.points_earned} points.`, 'success');
            
            // Update UI
            const taskId = formData.get('task_id');
            const taskCard = document.querySelector(`[data-task-id="${taskId}"]`);
            if (taskCard) {
                const actionBtn = taskCard.querySelector('.task-actions button');
                actionBtn.innerHTML = '✅ Completed';
                actionBtn.disabled = true;
                actionBtn.classList.remove('btn-primary');
                actionBtn.classList.add('btn-success');
            }
            
            closeModal('taskModal');
            
            // Refresh page to update points
            setTimeout(() => {
                window.location.reload();
            }, 2000);
        } else {
            showNotification(data.message || 'Failed to submit task completion', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to submit task completion. Please try again.', 'error');
    })
    .finally(() => {
        // Restore button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}
function startTask(taskId, taskTitle) {
    if (!taskId || !taskTitle) {
        showNotification('Invalid task information', 'error');
        return;
    }

    // Show confirmation modal
    const modalBody = document.getElementById('taskModalBody');
    modalBody.innerHTML = `
        <div class="task-confirmation">
            <div class="confirmation-icon">🚀</div>
            <h4>Start Task: ${taskTitle}</h4>
            <p>Are you ready to begin this environmental task? Once started, you'll have guidelines to complete it and earn points.</p>
            
            <div class="task-guidelines">
                <h5>📋 What happens next:</h5>
                <ul>
                    <li>You'll receive detailed task instructions</li>
                    <li>Complete the task within the given timeframe</li>
                    <li>Submit evidence of your completion</li>
                    <li>Earn points and badges upon verification</li>
                </ul>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn-outline" onclick="closeModal('taskModal')">Cancel</button>
                <button class="btn btn-primary" onclick="confirmStartTask(${taskId}, '${taskTitle}')">
                    🚀 Start Task
                </button>
            </div>
        </div>
    `;
    
    openModal('taskModal');
}

function confirmStartTask(taskId, taskTitle) {
    // Send request to start task
    fetch('/start-task', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            task_id: taskId,
            task_title: taskTitle
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(`Task "${taskTitle}" started successfully! Check your profile for progress.`, 'success');
            
            // Update UI
            const taskCard = document.querySelector(`[data-task-id="${taskId}"]`);
            if (taskCard) {
                const actionBtn = taskCard.querySelector('.task-actions button');
                actionBtn.innerHTML = '⏳ In Progress';
                actionBtn.disabled = true;
                actionBtn.classList.remove('btn-primary');
                actionBtn.classList.add('btn-outline');
            }
            
            closeModal('taskModal');
        } else {
            showNotification(data.message || 'Failed to start task', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to start task. Please try again.', 'error');
    });
}

// Water Conservation Functions
function joinWaterConservation() {
    openModal('waterConservationModal');
}

function confirmWaterConservation() {
    const selectedOption = document.querySelector('input[name="conservation_type"]:checked');
    
    if (!selectedOption) {
        showNotification('Please select a conservation activity', 'error');
        return;
    }

    const conservationType = selectedOption.value;
    
    // Send request to join water conservation
    fetch('/join-water-conservation', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            conservation_type: conservationType
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Successfully joined Water Conservation Drive! Check your tasks for details.', 'success');
            
            // Update UI
            const waterCard = document.querySelector('[data-task-id="water-conservation"]');
            if (waterCard) {
                const actionBtn = waterCard.querySelector('.task-actions button');
                actionBtn.innerHTML = '⏳ In Progress';
                actionBtn.disabled = true;
                actionBtn.classList.remove('btn-primary');
                actionBtn.classList.add('btn-outline');
            }
            
            closeModal('waterConservationModal');
            
            // Redirect to task details or profile
            setTimeout(() => {
                window.location.href = '/my-tasks';
            }, 2000);
        } else {
            showNotification(data.message || 'Failed to join conservation drive', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to join conservation drive. Please try again.', 'error');
    });
}

// Success Story Functions
function startSuccessStoryTask() {
    openModal('successStoryModal');
}

function submitSuccessStory() {
    const form = document.getElementById('successStoryForm');
    const formData = new FormData(form);
    
    // Validate required fields
    const title = formData.get('story_title');
    const category = formData.get('story_category');
    const content = formData.get('story_content');
    
    if (!title || !category || !content) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Show loading state
    const submitBtn = document.querySelector('#successStoryModal .btn-primary');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Submitting...';
    submitBtn.disabled = true;

    // Submit success story
    fetch('/submit-success-story', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Success story submitted! You earned 75 points. Thank you for inspiring others!', 'success');
            
            // Update UI
            const successCard = document.querySelector('[data-task-id="success-story"]');
            if (successCard) {
                const actionBtn = successCard.querySelector('.task-actions button');
                actionBtn.innerHTML = '✅ Completed';
                actionBtn.disabled = true;
                actionBtn.classList.remove('btn-primary');
                actionBtn.classList.add('btn-success');
            }
            
            closeModal('successStoryModal');
            form.reset();
        } else {
            showNotification(data.message || 'Failed to submit success story', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Failed to submit success story. Please try again.', 'error');
    })
    .finally(() => {
        // Restore button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}

// Reward Functions
function claimReward(rewardId, rewardName, pointsCost) {
    if (confirm(`Claim "${rewardName}" for ${pointsCost} points?`)) {
        fetch('/claim-reward', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                reward_id: rewardId,
                reward_name: rewardName,
                points_cost: pointsCost
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification(`Reward "${rewardName}" claimed successfully!`, 'success');
                
                // Update UI - could refresh page or update points display
                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            } else {
                showNotification(data.message || 'Failed to claim reward', 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Failed to claim reward. Please try again.', 'error');
        });
    }
}

// Leaderboard Filters
function initLeaderboardFilters() {
    const leaderboardFilters = document.querySelectorAll('.leaderboard-filters .filter-btn');
    
    leaderboardFilters.forEach(btn => {
        btn.addEventListener('click', function() {
            const period = this.dataset.period;
            
            // Update active filter
            leaderboardFilters.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // This would typically fetch new leaderboard data
            console.log(`Loading leaderboard for period: ${period}`);
            // loadLeaderboard(period);
        });
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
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

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);