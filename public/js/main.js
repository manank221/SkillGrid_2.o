// Main JavaScript for SkillGrid - Simplified Version (No Auth/News)

class SkillGridApp {
    constructor() {
        this.baseURL = window.location.origin;
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContact(e));
        }
    }

    async handleContact(e) {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        try {
            submitBtn.innerHTML = '<span class="loading"></span> Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(form);
            const response = await fetch(`${this.baseURL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.get('name'),
                    email: formData.get('email'),
                    subject: formData.get('subject'),
                    message: formData.get('message'),
                    service_type: formData.get('service_type')
                })
            });

            const data = await response.json();

            if (response.ok) {
                this.showNotification('Message sent successfully!', 'success');
                form.reset();
            } else {
                this.showNotification(data.error || 'Failed to send message', 'error');
            }
        } catch (error) {
            console.error('Contact error:', error);
            this.showNotification('Network error. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Count-up animation for stats
function animateCountUp(el, target, duration = 1200) {
    let start = 0;
    let startTime = null;
    function updateCount(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const value = Math.floor(progress * (target - start) + start);
        el.textContent = value + '+';
        if (progress < 1) {
            requestAnimationFrame(updateCount);
        } else {
            el.textContent = target + '+';
        }
    }
    requestAnimationFrame(updateCount);
}

// Trigger count-up when stats are in view
function handleStatsAnimation() {
    const stats = document.querySelectorAll('.stat-number');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'), 10);
                    if (!isNaN(target)) {
                        animateCountUp(el, target);
                        obs.unobserve(el);
                    }
                }
            });
        }, { threshold: 0.6 });
        stats.forEach(stat => observer.observe(stat));
    } else {
        // Fallback: animate all
        stats.forEach(el => {
            const target = parseInt(el.getAttribute('data-count'), 10);
            if (!isNaN(target)) {
                animateCountUp(el, target);
            }
        });
    }
}

// Contact form validation
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFieldError(input, message) {
    let err = input.parentElement.querySelector('.invalid-feedback');
    if (!err) {
        err = document.createElement('div');
        err.className = 'invalid-feedback';
        input.parentElement.appendChild(err);
    }
    err.textContent = message;
    input.classList.add('is-invalid');
}

function clearFieldError(input) {
    let err = input.parentElement.querySelector('.invalid-feedback');
    if (err) err.textContent = '';
    input.classList.remove('is-invalid');
}

function validateContactForm(form) {
    let valid = true;
    const name = form.name;
    const email = form.email;
    const subject = form.subject;
    const message = form.message;
    
    if (!name || !name.value.trim()) {
        if (name) showFieldError(name, 'Name is required.');
        valid = false;
    } else {
        if (name) clearFieldError(name);
    }
    
    if (!email || !email.value.trim()) {
        if (email) showFieldError(email, 'Email is required.');
        valid = false;
    } else if (!validateEmail(email.value.trim())) {
        if (email) showFieldError(email, 'Enter a valid email.');
        valid = false;
    } else {
        if (email) clearFieldError(email);
    }
    
    if (!subject || !subject.value.trim()) {
        if (subject) showFieldError(subject, 'Subject is required.');
        valid = false;
    } else {
        if (subject) clearFieldError(subject);
    }
    
    if (!message || !message.value.trim()) {
        if (message) showFieldError(message, 'Message is required.');
        valid = false;
    } else {
        if (message) clearFieldError(message);
    }
    
    return valid;
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main app
    window.app = new SkillGridApp();
    
    // Handle stats animation
    handleStatsAnimation();
    
    // Setup mobile navigation
    setupMobileNavigation();
    
    // Setup dropdown interactions
    setupDropdownInteractions();
    
    // Setup form handlers
    setupFormHandlers();
    
    // Setup smooth scrolling
    setupSmoothScrolling();
});

// Mobile Navigation Setup
function setupMobileNavigation() {
    const toggler = document.getElementById('navbarToggler');
    const menu = document.getElementById('navbarMenu');
    
    if (toggler && menu) {
        toggler.addEventListener('click', function() {
            const isOpen = menu.classList.toggle('show');
            toggler.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
        
        // Close menu when clicking on links
        menu.querySelectorAll('.navbar-link, .navbar-action, .navbar-btn').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 900) {
                    menu.classList.remove('show');
                    toggler.setAttribute('aria-expanded', 'false');
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!toggler.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.remove('show');
                toggler.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Mobile Services dropdown toggle
    const mobileDropdowns = document.querySelectorAll('.navbar-section.navbar-menu .navbar-dropdown');
    mobileDropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth > 900) return;
            e.preventDefault();
            // Close other open dropdowns
            mobileDropdowns.forEach(d => { 
                if (d !== dropdown) d.classList.remove('open'); 
            });
            dropdown.classList.toggle('open');
        });
    });
}

// Dropdown Interactions Setup
function setupDropdownInteractions() {
    const dropdowns = document.querySelectorAll('.custom-navbar .navbar-dropdown');
    dropdowns.forEach(dropdown => {
        const menu = dropdown.querySelector('.dropdown-menu-custom');
        if (!menu) return;
        
        let hoverTimeout;
        let isOverDropdown = false;
        let isOverMenu = false;

        dropdown.addEventListener('mouseenter', function() {
            isOverDropdown = true;
            clearTimeout(hoverTimeout);
            document.querySelectorAll('.custom-navbar .dropdown-menu-custom').forEach(m => {
                if (m !== menu) m.style.display = 'none';
            });
            menu.style.display = 'flex';
        });
        
        dropdown.addEventListener('mouseleave', function() {
            isOverDropdown = false;
            hoverTimeout = setTimeout(() => {
                if (!isOverMenu) menu.style.display = 'none';
            }, 120);
        });

        menu.addEventListener('mouseenter', function() {
            isOverMenu = true;
            clearTimeout(hoverTimeout);
        });
        
        menu.addEventListener('mouseleave', function() {
            isOverMenu = false;
            hoverTimeout = setTimeout(() => {
                if (!isOverDropdown) menu.style.display = 'none';
            }, 120);
        });

        dropdown.addEventListener('click', function(e) {
            if (e.target.closest('a')) return;
            e.stopPropagation();
            if (menu.style.display === 'flex') {
                menu.style.display = 'none';
            } else {
                document.querySelectorAll('.custom-navbar .dropdown-menu-custom').forEach(m => {
                    if (m !== menu) m.style.display = 'none';
                });
                menu.style.display = 'flex';
            }
        });

        menu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });

    document.addEventListener('click', function() {
        document.querySelectorAll('.custom-navbar .dropdown-menu-custom').forEach(menu => {
            menu.style.display = 'none';
        });
    });

    document.querySelectorAll('.custom-navbar .dropdown-menu-custom a').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelectorAll('.custom-navbar .dropdown-menu-custom').forEach(menu => {
                menu.style.display = 'none';
            });
        });
    });
}

// Form Handlers Setup
function setupFormHandlers() {
    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (!validateContactForm(contactForm)) return;
            
            const formData = {
                name: contactForm.name.value.trim(),
                email: contactForm.email.value.trim(),
                subject: contactForm.subject.value.trim(),
                service_type: contactForm.service_type ? contactForm.service_type.value : '',
                message: contactForm.message.value.trim()
            };
            
            fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    contactForm.reset();
                    contactForm.insertAdjacentHTML('beforebegin', '<div class="alert alert-success mt-3">Thank you! Your message has been sent.</div>');
                } else {
                    contactForm.insertAdjacentHTML('beforebegin', '<div class="alert alert-danger mt-3">There was an error sending your message. Please try again later.</div>');
                }
            })
            .catch(() => {
                contactForm.insertAdjacentHTML('beforebegin', '<div class="alert alert-danger mt-3">There was an error sending your message. Please try again later.</div>');
            });
        });
    }

    // Add loading states to forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', () => {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn && !submitBtn.disabled) {
                setTimeout(() => {
                    submitBtn.disabled = false;
                }, 5000); // Re-enable after 5 seconds as fallback
            }
        });
    });
}

// Smooth Scrolling Setup
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Portfolio Filtering (if portfolio page exists)
document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('#portfolio-filters .filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            portfolioCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-service') === filter) {
                    card.parentElement.style.display = '';
                } else {
                    card.parentElement.style.display = 'none';
                }
            });
        });
    });

    // Portfolio Lightbox
    const lightboxImgs = document.querySelectorAll('.lightbox-img');
    const lightboxModal = document.getElementById('portfolioLightbox');
    
    if (lightboxModal) {
        const lightboxImg = document.getElementById('portfolioLightboxImg');
        const lightboxCaption = document.getElementById('portfolioLightboxCaption');
        const lightboxLabel = document.getElementById('portfolioLightboxLabel');

        lightboxImgs.forEach(img => {
            img.addEventListener('click', function() {
                const fullSrc = img.getAttribute('data-full') || img.src;
                const caption = img.getAttribute('data-caption') || img.alt || '';
                if (lightboxImg) lightboxImg.src = fullSrc;
                if (lightboxImg) lightboxImg.alt = img.alt || 'Portfolio Preview';
                if (lightboxCaption) lightboxCaption.textContent = caption;
                if (lightboxLabel) lightboxLabel.textContent = img.alt || '';
                const modal = new bootstrap.Modal(lightboxModal);
                modal.show();
            });
        });

        // Keyboard accessibility for modal
        lightboxModal.addEventListener('shown.bs.modal', function() {
            lightboxModal.setAttribute('tabindex', '-1');
            lightboxModal.focus();
        });
        
        lightboxModal.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const modal = bootstrap.Modal.getInstance(lightboxModal);
                if (modal) modal.hide();
            }
        });
    }
});