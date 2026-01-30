// INNOVENGERS - Working Rewards & Tasks JavaScript

console.log('🚀 Loading working rewards system...');

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM loaded - initializing working task system');
    initWorkingTaskSystem();
});

function initWorkingTaskSystem() {
    console.log('🔧 Initializing working task system...');
    
    // Find all start task buttons
    const startTaskButtons = document.querySelectorAll('[data-action="start"]');
    console.log(`🔍 Found ${startTaskButtons.length} start task buttons`);
    
    // Add click event listeners to each button
    startTaskButtons.forEach((button, index) => {
        const taskId = button.getAttribute('data-task-id');
        const taskTitle = button.getAttribute('data-task-title');
        
        console.log(`🔧 Setting up button ${index + 1}: ID=${taskId}, Title="${taskTitle}"`);
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log(`🖱️ Start Task button clicked: ${taskTitle}`);
            startTask(taskId, taskTitle);
        });
    });
    
    // Check for modal
    const modal = document.getElementById('taskModal');
    if (modal) {
        console.log('✅ Task modal found');
    } else {
        console.error('❌ Task modal not found');
    }
    
    console.log('✅ Working task system initialized successfully');
}

// Start task function
function startTask(taskId, taskTitle) {
    console.log(`🚀 startTask called: ID=${taskId}, Title="${taskTitle}"`);
    
    // Check if user is logged in
    fetch('/api/check-session')
        .then(response => response.json())
        .then(data => {
            console.log(`📊 Session check: logged_in=${data.logged_in}`);
            
            if (!data.logged_in) {
                showNotification('Please login to start tasks', 'error');
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
                return;
            }
            
            // User is logged in, show task confirmation
            showTaskConfirmation(taskId, taskTitle);
        })
        .catch(error => {
            console.error('Session check error:', error);
            // Proceed anyway
            showTaskConfirmation(taskId, taskTitle);
        });
}

// Show task confirmation modal
function showTaskConfirmation(taskId, taskTitle) {
    console.log('📋 Showing task confirmation modal');
    
    const modal = document.getElementById('taskModal');
    const modalBody = document.getElementById('taskModalBody');
    
    if (!modal || !modalBody) {
        console.error('❌ Modal elements not found');
        alert(`Start Task: ${taskTitle}\n\nModal system not available. Task would be assigned here.`);
        return;
    }
    
    modalBody.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <div style="font-size: 4rem; margin-bottom: 20px;">🎲</div>
            <h4>Get Random Environmental Task</h4>
            <p>Ready to make a difference? We'll assign you a random environmental task based on your interests and current environmental needs.</p>
            
            <div style="background: rgba(76, 175, 80, 0.1); border-radius: 15px; padding: 25px; margin: 25px 0; text-align: left;">
                <h5 style="color: #2e7d32; margin-bottom: 15px;">🌍 What happens next:</h5>
                <ul style="margin: 0; padding-left: 25px;">
                    <li style="margin: 10px 0; color: #666;">You'll receive a randomly selected environmental task</li>
                    <li style="margin: 10px 0; color: #666;">Get detailed instructions and requirements</li>
                    <li style="margin: 10px 0; color: #666;">Complete the task within the given timeframe</li>
                    <li style="margin: 10px 0; color: #666;">Submit evidence of your completion</li>
                    <li style="margin: 10px 0; color: #666;">Earn points and badges upon verification</li>
                </ul>
            </div>
            
            <div style="margin: 25px 0;">
                <div style="display: flex; align-items: center; margin: 15px 0; padding: 10px; background: rgba(33, 150, 243, 0.1); border-radius: 10px;">
                    <span style="font-size: 1.5rem; margin-right: 15px;">🎯</span>
                    <span>Tasks are selected based on difficulty and category variety</span>
                </div>
                <div style="display: flex; align-items: center; margin: 15px 0; padding: 10px; background: rgba(33, 150, 243, 0.1); border-radius: 10px;">
                    <span style="font-size: 1.5rem; margin-right: 15px;">⭐</span>
                    <span>Points range from 85 to 250 based on task complexity</span>
                </div>
                <div style="display: flex; align-items: center; margin: 15px 0; padding: 10px; background: rgba(33, 150, 243, 0.1); border-radius: 10px;">
                    <span style="font-size: 1.5rem; margin-right: 15px;">🏆</span>
                    <span>Complete tasks to unlock achievements and rewards</span>
                </div>
            </div>
            
            <div style="display: flex; gap: 15px; justify-content: center; margin-top: 30px;">
                <button onclick="closeModal()" style="background: transparent; border: 2px solid #4CAF50; color: #4CAF50; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600;">Cancel</button>
                <button onclick="assignRandomTask()" style="background: #4CAF50; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600;">🎲 Get My Task</button>
            </div>
        </div>
    `;
    
    openModal();
}

// Assign random task
function assignRandomTask() {
    console.log('🎯 Assigning random task...');
    
    const modalBody = document.getElementById('taskModalBody');
    
    // Show loading
    modalBody.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 4rem; animation: spin 2s linear infinite; margin-bottom: 20px;">🔄</div>
            <h4>Assigning Your Task...</h4>
            <p>Finding the perfect environmental task for you...</p>
        </div>
        <style>
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    // Call the backend API
    fetch('/start-task', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({})
    })
    .then(response => {
        console.log(`📡 Task API response: ${response.status}`);
        return response.json();
    })
    .then(data => {
        console.log('📊 Task assignment response:', data);
        
        if (data.success) {
            displayAssignedTask(data.task);
            showNotification(`New task assigned: "${data.task.title}" (+${data.task.points} points)`, 'success');
        } else {
            console.error('❌ Task assignment failed:', data.message);
            showNotification(data.message || 'Failed to assign task', 'error');
            closeModal();
        }
    })
    .catch(error => {
        console.error('💥 Task assignment error:', error);
        showNotification('Failed to assign task. Please try again.', 'error');
        closeModal();
    });
}

// Display assigned task
function displayAssignedTask(task) {
    console.log('📋 Displaying assigned task:', task.title);
    
    const modalBody = document.getElementById('taskModalBody');
    
    const difficultyColors = {
        'easy': '#4CAF50',
        'medium': '#FF9800', 
        'hard': '#F44336'
    };
    
    const difficultyColor = difficultyColors[task.difficulty] || '#2196F3';
    
    modalBody.innerHTML = `
        <div style="text-align: center;">
            <div style="margin-bottom: 25px;">
                <div style="font-size: 4rem; margin-bottom: 15px;">🎉</div>
                <h3>Task Assigned Successfully!</h3>
            </div>
            
            <div style="background: rgba(76, 175, 80, 0.1); border-radius: 20px; padding: 25px; margin: 25px 0; border: 1px solid rgba(76, 175, 80, 0.3);">
                <div style="display: flex; align-items: center; margin-bottom: 20px; justify-content: center;">
                    <div style="font-size: 3rem; margin-right: 20px;">${task.icon}</div>
                    <div>
                        <h4 style="margin: 0 0 10px 0;">${task.title}</h4>
                        <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                            <span style="background: rgba(76, 175, 80, 0.2); color: #2e7d32; padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">${task.category}</span>
                            <span style="background-color: ${difficultyColor}; color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">${task.difficulty}</span>
                            <span style="background: rgba(255, 193, 7, 0.2); color: #F57C00; padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: 600;">+${task.points} points</span>
                        </div>
                    </div>
                </div>
                
                <div style="text-align: left;">
                    <p style="margin-bottom: 15px; color: #666;">${task.description}</p>
                    
                    <div style="margin-bottom: 15px;">
                        <strong>⏱️ Duration:</strong> ${task.duration}
                    </div>
                    
                    <div>
                        <strong>📋 Requirements:</strong>
                        <ul style="margin: 15px 0; padding-left: 25px;">
                            ${task.requirements.map(req => `<li style="margin: 8px 0; color: #666;">${req}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
            
            <div style="background: rgba(33, 150, 243, 0.1); padding: 20px; border-radius: 15px; margin: 25px 0; color: #666; font-size: 0.95rem;">
                <strong>Next Steps:</strong> Your task has been assigned! Visit your profile to track progress and submit completion evidence when you're done.
            </div>
            
            <div style="display: flex; gap: 15px; justify-content: center; margin-top: 30px;">
                <button onclick="closeModal()" style="background: transparent; border: 2px solid #4CAF50; color: #4CAF50; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600;">Close</button>
                <button onclick="goToProfile()" style="background: #4CAF50; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600;">📊 View My Tasks</button>
            </div>
        </div>
    `;
}

// Go to profile
function goToProfile() {
    console.log('📊 Redirecting to profile...');
    closeModal();
    window.location.href = '/profile#tasks';
}

// Modal functions
function openModal() {
    const modal = document.getElementById('taskModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        console.log('✅ Modal opened');
    } else {
        console.error('❌ Modal not found');
    }
}

function closeModal() {
    const modal = document.getElementById('taskModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        console.log('✅ Modal closed');
    }
}

// Notification function
function showNotification(message, type = 'info') {
    console.log(`📢 Notification: ${message} (${type})`);
    
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10000;
        max-width: 400px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        animation: slideInRight 0.3s ease;
    `;
    
    // Add type-specific styling
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#ff9800',
        info: '#2196F3'
    };
    
    notification.style.borderLeft = `4px solid ${colors[type] || colors.info}`;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: white; font-size: 18px; cursor: pointer; opacity: 0.7; margin-left: auto;">&times;</button>
        </div>
    `;
    
    // Add CSS for animation
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('taskModal');
    if (e.target === modal) {
        closeModal();
    }
});

console.log('✅ Working rewards system loaded successfully');