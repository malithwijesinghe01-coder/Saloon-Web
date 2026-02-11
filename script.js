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
                slide.classList.add('z-10', 'active');
            } else {
                slide.classList.replace('opacity-100', 'opacity-0');
                slide.classList.remove('z-10', 'active');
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
    // === Services Interaction ===
    function initInteractiveSection(containerId, itemClass, imageId) {
        const container = document.getElementById(containerId);
        const image = document.getElementById(imageId);

        if (!container || !image) return;

        const items = container.querySelectorAll(itemClass);
        if (!items.length) return;

        items.forEach(item => {
            item.addEventListener('click', () => {
                const newSrc = item.getAttribute('data-image');
                if (!newSrc) return;

                image.style.opacity = '0';
                setTimeout(() => {
                    image.src = newSrc;
                    image.style.opacity = '1';
                }, 300);

                items.forEach(i => {
                    i.classList.remove('active', 'border-gold-500', 'bg-white/5');
                    i.classList.add('border-transparent', 'bg-transparent');

                    const title = i.querySelector('h4');
                    // Reset to inactive color (assuming gray-300 for dark mode, or gray-400)
                    // The services section uses text-gray-300 for inactive
                    if (title) {
                        title.classList.remove('text-white');
                        title.classList.add('text-gray-300');
                    }
                });

                item.classList.remove('border-transparent', 'bg-transparent');
                item.classList.add('active', 'border-gold-500', 'bg-white/5');

                const activeTitle = item.querySelector('h4');
                if (activeTitle) {
                    activeTitle.classList.remove('text-gray-300');
                    activeTitle.classList.add('text-white');
                }
            });
        });
    }

    // Initialize all sections
    initInteractiveSection('services', '.service-item', 'service-image');
    initInteractiveSection('team', '.team-item', 'team-image');
    initInteractiveSection('gallery', '.gallery-item-interactive', 'gallery-image');
    initInteractiveSection('about', '.about-item', 'about-image');
});
