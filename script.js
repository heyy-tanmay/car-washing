// ========================================
// AUTOSHINE - Car Wash & Detailing Website
// JavaScript Interactivity
// ========================================

// ========================================
// MOBILE NAVIGATION - HAMBURGER MENU
// ========================================

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ========================================
// STICKY NAVIGATION - SCROLL EFFECT
// ========================================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        // Scrolling up
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ========================================
// PRICING CARD HOVER EFFECTS
// ========================================

const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Add a subtle glow effect
        this.style.transform = this.classList.contains('featured')
            ? 'scale(1.05) translateY(-10px)'
            : 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = this.classList.contains('featured')
            ? 'scale(1.05)'
            : 'translateY(0)';
    });

    // Add click animation
    const button = card.querySelector('.btn');
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);

        // Show feedback
        alert('Package selected! Please proceed to booking.');
    });
});

// ========================================
// TESTIMONIALS SLIDER
// ========================================

let currentTestimonialIndex = 0;

function scrollTestimonials(direction) {
    const slider = document.querySelector('.testimonials-slider');
    const cards = document.querySelectorAll('.testimonial-card');
    
    currentTestimonialIndex += direction;
    
    // Loop around
    if (currentTestimonialIndex >= cards.length) {
        currentTestimonialIndex = 0;
    } else if (currentTestimonialIndex < 0) {
        currentTestimonialIndex = cards.length - 1;
    }
    
    const scrollAmount = cards[currentTestimonialIndex].offsetLeft - 20;
    slider.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
    });
}

// Auto-scroll testimonials every 5 seconds on desktop
let autoScrollInterval;

function startAutoScroll() {
    if (window.innerWidth > 768) {
        autoScrollInterval = setInterval(() => {
            scrollTestimonials(1);
        }, 5000);
    }
}

function stopAutoScroll() {
    clearInterval(autoScrollInterval);
}

const testimonialSlider = document.querySelector('.testimonials-slider');

testimonialSlider.addEventListener('mouseenter', stopAutoScroll);
testimonialSlider.addEventListener('mouseleave', startAutoScroll);

window.addEventListener('resize', () => {
    stopAutoScroll();
    startAutoScroll();
});

startAutoScroll();

// ========================================
// BOOK APPOINTMENT BUTTON
// ========================================

const bookButtons = document.querySelectorAll('.btn-primary');

bookButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        showBookingModal();
    });
});

function showBookingModal() {
    const message = `
📅 BOOKING SYSTEM
================

Thank you for choosing AutoShine!

Please provide the following information:
1. Your Name
2. Phone Number
3. Email Address
4. Preferred Service Package
5. Preferred Date & Time

You will be redirected to our booking system.
Our team will confirm your appointment within 24 hours.

Contact: (555) 123-4567
Email: hello@autoshine.com
    `;

    alert(message);
}

// ========================================
// SMOOTH SCROLL ENHANCEMENT
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// INTERSECTION OBSERVER - REVEAL ON SCROLL
// ========================================

const revealElements = document.querySelectorAll('.pricing-card, .step-card, .testimonial-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => {
    el.style.opacity = '0';
    revealObserver.observe(el);
});

// ========================================
// INTERACTIVE STEP CARDS
// ========================================

const stepCards = document.querySelectorAll('.step-card');

stepCards.forEach((card, index) => {
    card.addEventListener('click', function() {
        const stepNumber = index + 1;
        const stepTitle = this.querySelector('h3').textContent;
        const stepDescription = this.querySelector('p').textContent;

        console.log(`Step ${stepNumber}: ${stepTitle}`);
        console.log(`Description: ${stepDescription}`);

        // Highlight effect
        this.style.borderColor = 'var(--accent-color)';
        setTimeout(() => {
            this.style.borderColor = 'transparent';
        }, 1500);
    });
});

// ========================================
// FORM VALIDATION HELPER (for future integration)
// ========================================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[0-9\-\+\(\)\s]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// ========================================
// RESPONSIVE BEHAVIOR
// ========================================

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// ========================================
// PAGE LOAD ANIMATIONS
// ========================================

window.addEventListener('load', () => {
    // Add animation to hero section
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease-out';
    }

    // Stagger animation for nav items
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach((item, index) => {
        item.style.animation = `slideInLeft ${0.5 + index * 0.1}s ease-out`;
    });
});

// ========================================
// PERFORMANCE - LAZY LOAD IMAGES (if added)
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================
// CONTACT SECTION - MAP PLACEHOLDER
// ========================================

const mapPlaceholder = document.querySelector('.map-placeholder');
if (mapPlaceholder) {
    mapPlaceholder.addEventListener('click', () => {
        alert('🗺️ Opening Google Maps\n\nLocation: 123 Shine Street, Auto City, CA 90001\n\nIn a production environment, this would open the actual Google Maps link.');
        // In production, you would redirect to:
        // window.open('https://maps.google.com/?q=123+Shine+Street+Auto+City+CA+90001', '_blank');
    });
}

// ========================================
// BUTTON RIPPLE EFFECT CSS
// ========================================

const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: rippleAnimation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes rippleAnimation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// CONSOLE MESSAGE (Fun Easter Egg!)
// ========================================

console.log('%c🚗 Welcome to AutoShine! 🚗', 'font-size: 24px; color: #ef476f; font-weight: bold;');
console.log('%cPremium Car Wash & Detailing Services', 'font-size: 16px; color: #0d3b66; font-weight: bold;');
console.log('%cLooking to join our team? Visit careers@autoshine.com', 'font-size: 12px; color: #666;');
