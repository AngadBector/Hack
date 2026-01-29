// INNOVENGERS - Public Input/Report System JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initFileUpload();
    initFormValidation();
    initAnonymousToggle();
    initFormSubmission();
});

// File Upload Functionality
function initFileUpload() {
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('evidence');
    const filePreview = document.getElementById('filePreview');
    let uploadedFiles = [];

    // Click to upload
    fileUploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    // Drag and drop
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.classList.add('dragover');
    });

    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.classList.remove('dragover');
    });

    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.classList.remove('dragover');
        
        const files = Array.from(e.dataTransfer.files);
        handleFiles(files);
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        handleFiles(files);
    });

    function handleFiles(files) {
        files.forEach(file => {
            if (validateFile(file)) {
                uploadedFiles.push(file);
                createFilePreview(file);
            }
        });
        updateFileInput();
    }

    function validateFile(file) {
        const maxSize = 10 * 1024 * 1024; // 10MB
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/mov', 'video/avi'];

        if (file.size > maxSize) {
            alert(`File "${file.name}" is too large. Maximum size is 10MB.`);
            return false;
        }

        if (!allowedTypes.includes(file.type)) {
            alert(`File "${file.name}" is not a supported format. Please use JPG, PNG, GIF, MP4, MOV, or AVI.`);
            return false;
        }

        return true;
    }

    function createFilePreview(file) {
        const previewItem = document.createElement('div');
        previewItem.className = 'preview-item';

        const removeBtn = document.createElement('button');
        removeBtn.className = 'preview-remove';
        removeBtn.innerHTML = '×';
        removeBtn.onclick = () => removeFile(file, previewItem);

        if (file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.src = URL.createObjectURL(file);
            img.alt = file.name;
            previewItem.appendChild(img);
        } else if (file.type.startsWith('video/')) {
            const video = document.createElement('video');
            video.src = URL.createObjectURL(file);
            video.muted = true;
            previewItem.appendChild(video);
        }

        previewItem.appendChild(removeBtn);
        filePreview.appendChild(previewItem);
    }

    function removeFile(file, previewItem) {
        uploadedFiles = uploadedFiles.filter(f => f !== file);
        previewItem.remove();
        updateFileInput();
    }

    function updateFileInput() {
        // Create a new DataTransfer object to update the file input
        const dt = new DataTransfer();
        uploadedFiles.forEach(file => dt.items.add(file));
        fileInput.files = dt.files;
    }
}

// Form Validation
function initFormValidation() {
    const form = document.getElementById('reportForm');
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });

    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();

        // Remove existing error styling
        field.classList.remove('error');

        // Validate based on field type
        let isValid = true;
        let errorMessage = '';

        if (!value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else {
            switch (field.type) {
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid email address';
                    }
                    break;
                case 'tel':
                    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
                    if (!phoneRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid phone number';
                    }
                    break;
            }
        }

        if (!isValid) {
            field.classList.add('error');
            showFieldError(field, errorMessage);
        } else {
            field.classList.add('valid');
            clearFieldError(field);
        }

        return isValid;
    }

    function clearFieldError(field) {
        if (typeof field === 'object' && field.target) {
            field = field.target;
        }
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    function showFieldError(field, message) {
        clearFieldError(field);
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.color = 'var(--hazardous)';
        errorElement.style.fontSize = 'var(--font-size-xs)';
        errorElement.style.marginTop = 'var(--spacing-xs)';
        field.parentNode.appendChild(errorElement);
    }
}

// Anonymous Toggle
function initAnonymousToggle() {
    const anonymousCheckbox = document.querySelector('input[name="anonymous"]');
    const contactSection = document.getElementById('contactSection');

    anonymousCheckbox.addEventListener('change', function() {
        if (this.checked) {
            contactSection.style.opacity = '0.5';
            contactSection.style.pointerEvents = 'none';
            
            // Clear contact fields
            const contactInputs = contactSection.querySelectorAll('input');
            contactInputs.forEach(input => {
                input.value = '';
                input.removeAttribute('required');
            });
        } else {
            contactSection.style.opacity = '1';
            contactSection.style.pointerEvents = 'auto';
        }
    });
}

// Form Submission
function initFormSubmission() {
    const form = document.getElementById('reportForm');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitReport();
        }
    });

    function validateForm() {
        const requiredFields = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('error');
                field.focus();
            }
        });

        if (!isValid) {
            showNotification('Please fill in all required fields', 'error');
        }

        return isValid;
    }

    function submitReport() {
        // Show loading state
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Submitting...';
        submitBtn.disabled = true;

        // Create FormData object
        const formData = new FormData(form);

        // Submit the form
        fetch(form.action, {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (response.ok) {
                return response.text();
            }
            throw new Error('Network response was not ok');
        })
        .then(data => {
            showNotification('Report submitted successfully! You will receive updates on your report.', 'success');
            form.reset();
            document.getElementById('filePreview').innerHTML = '';
            
            // Redirect after success
            setTimeout(() => {
                window.location.href = '/';
            }, 3000);
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Failed to submit report. Please try again.', 'error');
        })
        .finally(() => {
            // Restore button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
    }
}

// Utility Functions
function resetForm() {
    const form = document.getElementById('reportForm');
    const filePreview = document.getElementById('filePreview');
    
    if (confirm('Are you sure you want to reset the form? All entered data will be lost.')) {
        form.reset();
        filePreview.innerHTML = '';
        
        // Clear all error states
        const errorFields = form.querySelectorAll('.error');
        errorFields.forEach(field => {
            field.classList.remove('error');
        });
        
        const errorMessages = form.querySelectorAll('.field-error');
        errorMessages.forEach(error => error.remove());
        
        showNotification('Form has been reset', 'info');
    }
}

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

// Category-based form adjustments
document.getElementById('category').addEventListener('change', function() {
    const category = this.value;
    const severitySelect = document.getElementById('severity');
    
    // Adjust severity options based on category
    if (category === 'air_pollution' || category === 'water_contamination') {
        // These are typically more serious
        severitySelect.querySelector('option[value="low"]').style.display = 'none';
    } else {
        severitySelect.querySelector('option[value="low"]').style.display = 'block';
    }
});

// Auto-fill location if geolocation is available
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(position) {
        // This would typically use a reverse geocoding service
        // For now, we'll just log the coordinates
        console.log('User location:', position.coords.latitude, position.coords.longitude);
        
        // You could add a button to auto-fill location based on coordinates
        const locationDetails = document.getElementById('location_details');
        if (!locationDetails.value) {
            locationDetails.placeholder = `Coordinates: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`;
        }
    });
}