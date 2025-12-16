// ==================== Parallax Animation with Frames ====================
const canvas = document.getElementById('parallaxCanvas');
const ctx = canvas.getContext('2d');

// Parallax settings
const frameCount = 80;
const images = [];
let imagesLoaded = 0;
let currentFrame = 0;

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    renderFrame(currentFrame);
}

// Preload all frames
function preloadImages() {
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        const frameNumber = i.toString().padStart(2, '0');
        img.src = `photos/frame_${frameNumber}_delay-0.1s.png`;

        img.onload = () => {
            imagesLoaded++;
            if (imagesLoaded === frameCount) {
                console.log('All frames loaded');
                renderFrame(0);
            }
        };

        img.onerror = () => {
            console.error(`Failed to load frame ${i}`);
        };

        images[i] = img;
    }
}

// Render specific frame
function renderFrame(index) {
    if (!images[index] || !images[index].complete) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const img = images[index];
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;

    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
}

// Update frame based on scroll position
function updateFrame() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = scrollTop / maxScroll;

    // Map scroll to frame index (0 to frameCount - 1)
    const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
    );

    if (frameIndex !== currentFrame) {
        currentFrame = frameIndex;
        renderFrame(currentFrame);
    }
}

// Initialize parallax
window.addEventListener('load', () => {
    resizeCanvas();
    preloadImages();
});

window.addEventListener('resize', resizeCanvas);
window.addEventListener('scroll', updateFrame);

// ==================== Navigation ====================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active link highlighting
function setActiveLink() {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveLink);

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }

        // Close mobile menu
        navMenu.classList.remove('active');
    });
});

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.about-card, .stat-card, .service-card, .gallery-item, .advantage-card, .contact-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==================== Contact Form ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Here you would normally send the data to a server
    console.log('Form submitted:', { name, phone, email, message });

    // Show success message
    alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');

    // Reset form
    contactForm.reset();
});

// ==================== Scroll Indicator ====================
const scrollIndicator = document.querySelector('.scroll-indicator');

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        scrollIndicator.style.opacity = '0';
    } else {
        scrollIndicator.style.opacity = '1';
    }
});

// ==================== Performance Optimization ====================
// Throttle scroll events for better performance
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Apply throttling to scroll-heavy functions
const throttledUpdateFrame = throttle(updateFrame, 16); // ~60fps
window.removeEventListener('scroll', updateFrame);
window.addEventListener('scroll', throttledUpdateFrame);

// ==================== Loading Screen ====================
window.addEventListener('load', () => {
    // Hide scroll indicator after a few seconds
    setTimeout(() => {
        scrollIndicator.style.transition = 'opacity 1s ease';
    }, 3000);
});
