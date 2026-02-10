document.addEventListener('DOMContentLoaded', () => {
    // === Navigation Scroll Effect ===
    const navbar = document.getElementById('navbar');
    const heroSection = document.getElementById('home');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled', 'bg-white/95', 'shadow-md');
            navbar.classList.remove('bg-transparent', 'py-4');
        } else {
            navbar.classList.remove('scrolled', 'bg-white/95', 'shadow-md');
            navbar.classList.add('bg-transparent', 'py-4');
        }
    });

    // === Mobile Menu ===
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });

    // === Hero Carousel ===
    const slides = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('#carousel-dots button');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Handle wrapping
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Update slides
        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.replace('opacity-0', 'opacity-100');
                slide.classList.add('z-10');
            } else {
                slide.classList.replace('opacity-100', 'opacity-0');
                slide.classList.remove('z-10');
            }
        });

        // Update dots
        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.remove('bg-white/50');
                dot.classList.add('bg-white', 'w-4');
            } else {
                dot.classList.add('bg-white/50');
                dot.classList.remove('bg-white', 'w-4');
            }
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Event Listeners for Controls
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetInterval();
        });
    });

    // Auto Play
    function startInterval() {
        slideInterval = setInterval(nextSlide, 5000); // Change every 5 seconds
    }

    function resetInterval() {
        clearInterval(slideInterval);
        startInterval();
    }

    // Initialize
    showSlide(0);
    startInterval();

    // === Scroll Animations (Intersection Observer) ===
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.classList.remove('opacity-0'); // Remove initial hidden state if set in CSS
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Sub-headers and sections to animate
    document.querySelectorAll('section h2, section h3, .service-card').forEach(el => {
        el.classList.add('opacity-0'); // Ensure hidden initially for animation
        observer.observe(el);
    });
});
