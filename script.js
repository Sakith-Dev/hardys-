// =========================================================================
// HARDYS BUILDING MATERIALS - SCRIPTS
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
        
        // Change icon based on state
        if(navLinks.classList.contains('active')) {
            mobileMenuBtn.innerHTML = '<i data-lucide="x"></i>';
        } else {
            mobileMenuBtn.innerHTML = '<i data-lucide="menu"></i>';
        }
        lucide.createIcons();
    });

    // Close mobile menu when clicking a link
    const links = document.querySelectorAll('.nav-links li a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i data-lucide="menu"></i>';
            lucide.createIcons();
        });
    });

    // 3. Scroll Animations (Intersection Observer)
    const fadeUpElements = document.querySelectorAll('.fade-up');
    const fadeInElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                // Remove visible class so animation repeats on scroll
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    fadeUpElements.forEach(el => observer.observe(el));
    fadeInElements.forEach(el => observer.observe(el));

    // Initially check visible elements
    setTimeout(() => {
        fadeUpElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                el.classList.add('visible');
            }
        });
    }, 100);

    // Hero Slider Auto-play
    const heroImages = document.querySelectorAll('.hero-img');
    if (heroImages.length > 1) {
        let currentHeroIndex = 0;
        setInterval(() => {
            heroImages[currentHeroIndex].classList.remove('active');
            currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
            heroImages[currentHeroIndex].classList.add('active');
        }, 5000); // Change image every 5 seconds
    }

});

// 4. Collection Tabs Functionality
function openTab(event, tabName) {
    // Hide all content
    const contents = document.querySelectorAll('.collection-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected content and activate button
    document.getElementById(tabName).classList.add('active');
    event.currentTarget.classList.add('active');
}

// Intercept form submissions for actual mailto action
    document.addEventListener('submit', (e) => {
        if(e.target.classList.contains('contact-form')) {
            e.preventDefault();
            
            const name = e.target.querySelector('input[type="text"]').value;
            const phone = e.target.querySelector('input[type="tel"]').value;
            const email = e.target.querySelector('input[type="email"]').value;
            const message = e.target.querySelector('textarea').value;
            
            const subject = encodeURIComponent('New Inquiry from Hardys Website: ' + name);
            const body = encodeURIComponent(
                'Name: ' + name + '\n' +
                'Phone: ' + phone + '\n' +
                'Email: ' + email + '\n\n' +
                'Message:\n' + message
            );
            
            // Open default mail client
            window.location.href = 'mailto:hardyslanka@gmail.com?subject=' + subject + '&body=' + body;
            
            // Optional visual feedback
            const btn = e.target.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Opening Email Client...';
            
            setTimeout(() => {
                btn.innerText = originalText;
                e.target.reset(); // clear form
            }, 3000);
        }
    });
