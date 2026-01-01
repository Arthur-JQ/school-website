// Smooth scroll reveal animation
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

reveals.forEach(reveal => {
    revealObserver.observe(reveal);
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            const navLinks = document.querySelector('.nav-links');
            const burgerMenu = document.querySelector('.burger-menu');
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                burgerMenu.classList.remove('active');
            }
        }
    });
});

// Header background on scroll
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.backgroundColor = 'rgba(250, 250, 250, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    } else {
        header.style.backgroundColor = 'rgba(250, 250, 250, 0.95)';
        header.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.03)';
    }
    
    lastScroll = currentScroll;
});

// Burger menu toggle
const burgerMenu = document.querySelector('.burger-menu');
const navLinks = document.querySelector('.nav-links');

if (burgerMenu && navLinks) {
    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-input');

if (newsletterForm && newsletterInput) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterInput.value.trim();
        
        if (email) {
            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(email)) {
                // Here you would typically send the email to a server
                alert('Спасибо! Ваш запрос отправлен.');
                newsletterInput.value = '';
            } else {
                alert('Пожалуйста, введите корректный email адрес.');
            }
        } else {
            alert('Пожалуйста, введите email адрес.');
        }
    });
}

