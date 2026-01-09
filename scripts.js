// Shared JavaScript for Hollywood Interior UG Website

// Initialize Feather Icons
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getOffsetTop();
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Sticky header
    const nav = document.querySelector('custom-navigation');
    window.addEventListener('scroll', () => {
        if (nav) {
            if (window.scrollY > 100) {
                nav.shadowRoot.querySelector('nav').classList.add('bg-white', 'shadow-lg');
                nav.shadowRoot.querySelector('nav').classList.remove('bg-transparent');
            } else {
                nav.shadowRoot.querySelector('nav').classList.remove('bg-white', 'shadow-lg');
                nav.shadowRoot.querySelector('nav').classList.add('bg-transparent');
            }
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all service cards, testimonials, and gallery items
    document.querySelectorAll('.service-card, .testimonial-card, .gallery-item').forEach(el => {
        observer.observe(el);
    });

    // WhatsApp click event
    document.querySelectorAll('[href*="whatsapp"]').forEach(link => {
        link.addEventListener('click', function(e) {
            if (!this.getAttribute('href').includes('256XXXXXXXXX')) {
                // If it's not a placeholder, let it proceed
                return;
            }
            e.preventDefault();
            alert('Please update the WhatsApp number in the link for your business. Current placeholder: +256 XXX XXX XXX');
        });
    });

    // Phone click event
    document.querySelectorAll('[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === 'tel:+256XXXXXXXXX') {
                e.preventDefault();
                alert('Please update the phone number in the link for your business. Current placeholder: +256 XXX XXX XXX');
            }
        });
    });

    // Image lazy loading
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/vanilla-lazyload@17.8.3/dist/lazyload.min.js';
        document.body.appendChild(script);
    }

    // Form validation helper
    window.validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    window.validatePhone = (phone) => {
        const re = /^[\d\s\-\+\(\)\.]+$/;
        return re.test(phone) && phone.replace(/[\s\-\+\(\)\.]/g, '').length >= 9;
    };

    // Contact form enhancement
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const phoneInput = contactForm.querySelector('#phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 0) {
                    value = '+256 ' + value.substring(0,9).replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
                }
                e.target.value = value;
            });
        }
    }

    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(to right, #D4AF37, #2C5282);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
});

// Custom Element helper method
Element.prototype.getOffsetTop = function() {
    let offsetTop = 0;
    let element = this;
    
    while(element) {
        offsetTop += element.offsetTop;
        element = element.offsetParent;
    }
    
    return offsetTop;
};

// Debounce helper for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(() => {
    // Update any responsive elements if needed
    const nav = document.querySelector('custom-navigation');
    if (nav && window.innerWidth >= 768) {
        nav.shadowRoot.querySelector('.mobile-menu')?.classList.remove('active');
    }
}, 250));