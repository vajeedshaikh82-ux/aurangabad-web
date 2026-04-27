/* =============================================
   AURANGABAD WEB — Premium Interactive Scripts
   ============================================= */

// ============================================
// CONFIGURATION & SETUP
// ============================================

// EmailJS Configuration — Replace these placeholders with your actual credentials
// Get them from https://www.emailjs.com/ after creating your account, service, and template
const EMAILJS_CONFIG = {
    SERVICE_ID: 'YOUR_SERVICE_ID',      // Replace with your EmailJS Service ID
    TEMPLATE_ID: 'YOUR_TEMPLATE_ID',    // Replace with your EmailJS Template ID
    PUBLIC_KEY: 'YOUR_PUBLIC_KEY'       // Replace with your EmailJS Public Key
};

// ============================================
// DOM ELEMENTS
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoader = submitBtn.querySelector('.btn-loader');
const formMessage = document.getElementById('formMessage');

// ============================================
// 1. NAVBAR SCROLL EFFECT
// ============================================
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll);

// ============================================
// 2. MOBILE HAMBURGER MENU
// ============================================
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
}

hamburger.addEventListener('click', toggleMobileMenu);

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});

// Close menu when clicking outside
window.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        closeMobileMenu();
    }
});

// ============================================
// 3. SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 4. SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.section-header, .about-card, .service-card, .project-card, .pricing-card, .contact-info, .contact-form');
    
    revealElements.forEach((el, index) => {
        el.classList.add('reveal');
        // Stagger animations within grids
        const delayClass = `reveal-delay-${(index % 5) + 1}`;
        el.classList.add(delayClass);
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optionally stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
}

// ============================================
// 5. EMAILJS CONTACT FORM
// ============================================

/**
 * Shows a message below the form
 * @param {string} text - Message text
 * @param {string} type - 'success' or 'error'
 */
function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
    
    // Auto-hide after 6 seconds
    setTimeout(() => {
        formMessage.className = 'form-message';
        formMessage.textContent = '';
    }, 6000);
}

/**
 * Sets the loading state of the submit button
 * @param {boolean} isLoading 
 */
function setLoadingState(isLoading) {
    submitBtn.disabled = isLoading;
    btnText.hidden = isLoading;
    btnLoader.hidden = !isLoading;
}

/**
 * Validates form inputs
 * @returns {boolean}
 */
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !phone || !message) {
        showFormMessage('Please fill in all fields.', 'error');
        return false;
    }

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return false;
    }

    return true;
}

/**
 * Sends the contact form using EmailJS
 */
async function sendContactForm(e) {
    e.preventDefault();

    // Reset previous messages
    formMessage.className = 'form-message';
    formMessage.textContent = '';

    // Validate
    if (!validateForm()) return;

    // Check if EmailJS is configured
    if (EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID' ||
        EMAILJS_CONFIG.TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
        EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        showFormMessage(
            'EmailJS is not configured yet. Please update the credentials in script.js.',
            'error'
        );
        return;
    }

    // Show loading
    setLoadingState(true);

    try {
        // Initialize EmailJS
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

        // Get form data
        const formData = {
            from_name: document.getElementById('name').value.trim(),
            from_email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            message: document.getElementById('message').value.trim(),
            to_email: 'vajeedshaikh82@gmail.com'
        };

        // Send email
        const response = await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            formData
        );

        console.log('Email sent successfully:', response);
        
        showFormMessage(
            'Thank you! Your message has been sent successfully.',
            'success'
        );
        
        // Reset form
        contactForm.reset();

    } catch (error) {
        console.error('Email failed to send:', error);
        showFormMessage(
            'Something went wrong. Please try again later.',
            'error'
        );
    } finally {
        setLoadingState(false);
    }
}

// Bind form submit
if (contactForm) {
    contactForm.addEventListener('submit', sendContactForm);
}

// ============================================
// 6. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
// ============================================
function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightActiveNavLink);

// ============================================
// 7. PARALLAX EFFECT FOR HERO GLOW
// ============================================
function handleParallax() {
    const glow = document.querySelector('.hero-glow');
    if (glow) {
        const scrolled = window.pageYOffset;
        glow.style.transform = `translateX(-50%) translateY(${scrolled * 0.2}px)`;
    }
}

window.addEventListener('scroll', handleParallax);

// ============================================
// 8. TILT EFFECT FOR CARDS (Desktop only)
// ============================================
function initTiltEffect() {
    // Only on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cards = document.querySelectorAll('.service-card, .project-card, .pricing-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initTiltEffect();
    handleNavbarScroll(); // Run once on load
    highlightActiveNavLink(); // Run once on load
    
    // Set dynamic year in footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

// ============================================
// EMAILJS SETUP INSTRUCTIONS (for reference)
// ============================================
/*
To make the contact form work, follow these steps:

1. Sign up for free at: https://www.emailjs.com/

2. Create an Email Service:
   - Go to "Email Services" → "Add New Service"
   - Choose your email provider (e.g., Gmail, Outlook)
   - Follow the connection steps
   - Copy the "Service ID"

3. Create an Email Template:
   - Go to "Email Templates" → "Create New Template"
   - Design your email template using these variables:
     {{from_name}} — Sender's name
     {{from_email}} — Sender's email
     {{phone}} — Sender's phone
     {{message}} — Message content
     {{to_email}} — Your receiving email (vajeedshaikh82@gmail.com)
   - Copy the "Template ID"

4. Get your Public Key:
   - Go to "Account" → "General"
   - Copy the "Public Key"

5. Update script.js:
   Replace the placeholder values in EMAILJS_CONFIG with your actual credentials:
   
   const EMAILJS_CONFIG = {
       SERVICE_ID: 'your_actual_service_id',
       TEMPLATE_ID: 'your_actual_template_id',
       PUBLIC_KEY: 'your_actual_public_key'
   };

That's it! The contact form will now send emails directly to vajeedshaikh82@gmail.com
*/
