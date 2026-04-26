// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Add simple inline CSS for mobile menu active state
    if(navLinks.classList.contains('active')) {
        navLinks.style.display = 'flex';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#fff';
        navLinks.style.flexDirection = 'column';
        navLinks.style.padding = '2rem 0';
        navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.05)';
    } else {
        navLinks.style.display = 'none';
    }
});

// Handle window resize for mobile menu
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.style.display = 'flex';
        navLinks.style.position = 'static';
        navLinks.style.flexDirection = 'row';
        navLinks.style.padding = '0';
        navLinks.style.boxShadow = 'none';
        navLinks.classList.remove('active');
    } else if (!navLinks.classList.contains('active')) {
        navLinks.style.display = 'none';
    }
});

// Fade-in Animation Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach((el) => {
    observer.observe(el);
});

// Simple Carousel Dots Logic (Testimonials)
const carousel = document.getElementById('carousel');
const dots = document.querySelectorAll('.testimonials .dot');

if (carousel && dots.length > 0) {
    // Add scroll event listener to update dots
    carousel.addEventListener('scroll', () => {
        const scrollPosition = carousel.scrollLeft;
        const cardWidth = carousel.offsetWidth;
        // Calculate current index
        const currentIndex = Math.round(scrollPosition / cardWidth);
        
        // Update active dot
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    });

    // Add click event listener to dots to scroll carousel
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const cardWidth = carousel.offsetWidth;
            carousel.scrollTo({
                left: cardWidth * index,
                behavior: 'smooth'
            });
        });
    });
}

// Hero Slider Logic
const heroSlides = document.querySelectorAll('.hero-slide');
const sliderDots = document.querySelectorAll('.slider-dot');
let currentSlide = 0;
let slideInterval;

function goToSlide(index) {
    // Remove active from all
    heroSlides.forEach(slide => slide.classList.remove('active'));
    sliderDots.forEach(dot => dot.classList.remove('active'));
    
    // Add active to current
    heroSlides[index].classList.add('active');
    sliderDots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    let next = currentSlide + 1;
    if (next >= heroSlides.length) next = 0;
    goToSlide(next);
}

if (heroSlides.length > 0) {
    // Start auto slide
    slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    
    // Click events for slider dots
    sliderDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval); // Stop auto slide when clicked
            goToSlide(index);
            slideInterval = setInterval(nextSlide, 5000); // Restart auto slide
        });
    });
}
