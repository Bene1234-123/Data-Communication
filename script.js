// =============================================
// PROFILE MANAGEMENT
// =============================================

function saveProfile() {
    const bio = document.getElementById('bio').value.trim();
    const imageInput = document.getElementById('profileImg');

    // Validation
    if (!bio) {
        alert('Please add a short biography.');
        return;
    }

    // Display static profile information
    document.getElementById('displayBio').textContent = bio;

    // Handle image
    if (imageInput && imageInput.files && imageInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('displayImage').src = e.target.result;
        };
        reader.readAsDataURL(imageInput.files[0]);
    }

    // Show profile display
    document.getElementById('profileDisplay').style.display = 'block';

    // Show success message
    showNotification('Profile saved successfully!', 'success');

    // Scroll to profile display
    setTimeout(() => {
        document.getElementById('profileDisplay').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// Handle image preview as user selects
document.addEventListener('DOMContentLoaded', function() {
    const profileImgInput = document.getElementById('profileImg');
    const imagePreview = document.querySelector('.image-preview');

    if (profileImgInput) {
        profileImgInput.addEventListener('change', function(e) {
            if (e.target.files && e.target.files[0]) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    imagePreview.innerHTML = `<img src="${event.target.result}" alt="Preview">`;
                };
                reader.readAsDataURL(e.target.files[0]);
            }
        });
    }
});

// =============================================
// VIDEO MANAGEMENT
// =============================================

function toggleVideo() {
    const videoContainer = document.getElementById('videoContainer');
    const iframe = document.getElementById('learningVideo');
    const button = document.getElementById('videoToggleButton');
    const videoSrc = 'https://www.youtube.com/embed/VDkYgGGtDnc?si=D1bEGCSYtLpDjJkC&autoplay=1';

    if (videoContainer.style.display === 'none' || videoContainer.style.display === '') {
        iframe.src = videoSrc;
        videoContainer.style.display = 'block';
        button.textContent = '⏸️ Hide Video';
    } else {
        iframe.src = '';
        videoContainer.style.display = 'none';
        button.textContent = '▶️ Show Video';
    }
}

// =============================================
// NOTIFICATION SYSTEM
// =============================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 25px',
        borderRadius: '6px',
        zIndex: '9999',
        animation: 'slideIn 0.3s ease-out',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    });

    // Set background color based on type
    const colors = {
        success: '#6bcf7f',
        error: '#ff6b6b',
        warning: '#ffd93d',
        info: '#0066cc'
    };

    notification.style.backgroundColor = colors[type];
    notification.style.color = type === 'warning' ? '#333' : 'white';

    // Add to body
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// =============================================
// SMOOTH SCROLL ENHANCEMENT
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            const target = href && document.querySelector(href);
            if (href !== '#' && target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// =============================================
// ACTIVE NAVIGATION HIGHLIGHT
// =============================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// =============================================
// ANIMATION ON SCROLL
// =============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all subsections and resource cards
document.addEventListener('DOMContentLoaded', function() {
    const elementsToObserve = document.querySelectorAll('.subsection, .resource-card, .inspiration-card');
    elementsToObserve.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// =============================================
// FORM VALIDATION HELPERS
// =============================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateInput(input, type = 'text') {
    const value = input.value.trim();
    
    if (type === 'email') {
        return validateEmail(value);
    }
    
    return value.length > 0;
}

// =============================================
// KEYBOARD NAVIGATION
// =============================================

document.addEventListener('keydown', (e) => {
    // Escape key to close video
    if (e.key === 'Escape') {
        const videoContainer = document.getElementById('videoContainer');
        if (videoContainer && videoContainer.style.display !== 'none') {
            videoContainer.style.display = 'none';
        }
    }
});

// =============================================
// LOCAL STORAGE FOR PROFILE
// =============================================

function saveProfileToStorage() {
    const profile = {
        name: document.getElementById('fullName').value,
        id: document.getElementById('studentId').value,
        bio: document.getElementById('bio').value,
        image: document.getElementById('profileImg').files[0] ? 
            'image_stored' : null
    };
    localStorage.setItem('userProfile', JSON.stringify(profile));
}

function loadProfileFromStorage() {
    const stored = localStorage.getItem('userProfile');
    if (stored) {
        const profile = JSON.parse(stored);
        document.getElementById('fullName').value = profile.name || '';
        document.getElementById('studentId').value = profile.id || '';
        document.getElementById('bio').value = profile.bio || '';
    }
}

// Load profile on page load
window.addEventListener('load', loadProfileFromStorage);

// Save profile data when inputs change
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('#fullName, #studentId, #bio');
    inputs.forEach(input => {
        input.addEventListener('input', saveProfileToStorage);
    });
});

// =============================================
// THEME TOGGLE (Optional Enhancement)
// =============================================

function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Load saved theme preference
window.addEventListener('load', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
});

// =============================================
// ANIMATION STYLES (CSS-in-JS)
// =============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .nav-link.active {
        background-color: rgba(255, 255, 255, 0.3);
        border-bottom: 2px solid white;
    }

    @media (max-width: 768px) {
        .nav-menu {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(style);

// =============================================
// UTILITY FUNCTIONS
// =============================================

// Debounce function for performance optimization
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// Get readable file size
function getFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// =============================================
// ACCESSIBILITY IMPROVEMENTS
// =============================================

// Ensure buttons are keyboard accessible
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button, a.btn-resource, a.nav-link');
    buttons.forEach(btn => {
        btn.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
});

// =============================================
// FORM RESET
// =============================================

function resetProfile() {
    document.getElementById('fullName').value = '';
    document.getElementById('studentId').value = '';
    document.getElementById('bio').value = '';
    document.getElementById('profileImg').value = '';
    document.querySelector('.image-preview').innerHTML = '';
    document.getElementById('profileDisplay').style.display = 'none';
    localStorage.removeItem('userProfile');
    showNotification('Profile reset successfully', 'info');
}

// =============================================
// PAGE LOAD COMPLETION
// =============================================

window.addEventListener('load', function() {
    console.log('Data Communication Portal loaded successfully!');
    // Fade in page content
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});
