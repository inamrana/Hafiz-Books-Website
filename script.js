/* =============================================
   HAFIZ BOOKS & STATIONERS - JAVASCRIPT
   Navigation, Animations, Scroll Effects
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ===== ELEMENTS =====
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav__link');
    const statNumbers = document.querySelectorAll('.hero__stat-number');
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    // ===== HEADER SCROLL EFFECT =====
    let lastScroll = 0;

    function handleHeaderScroll() {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();


    // ===== MOBILE NAVIGATION =====
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        }
    });


    // ===== ACTIVE NAV LINK ON SCROLL =====
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        const scrollY = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });


    // ===== COUNTER ANIMATION =====
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        const heroSection = document.getElementById('hero');
        const heroRect = heroSection.getBoundingClientRect();
        const heroBottom = heroRect.bottom;

        // Start animation when hero stats are visible
        if (heroBottom > 0 && heroRect.top < window.innerHeight) {
            countersAnimated = true;

            statNumbers.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };

                // Slight delay for stagger effect
                setTimeout(updateCounter, 200);
            });
        }
    }

    window.addEventListener('scroll', animateCounters, { passive: true });
    // Run once on load in case hero is already visible
    setTimeout(animateCounters, 500);


    // ===== SCROLL REVEAL ANIMATION =====
    function revealOnScroll() {
        const triggerBottom = window.innerHeight * 0.88;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                el.classList.add('revealed');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll, { passive: true });
    // Run once on load
    setTimeout(revealOnScroll, 100);


    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height'));
                const elementPosition = target.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // ===== WHATSAPP FLOAT VISIBILITY =====
    const whatsappFloat = document.getElementById('whatsappFloat');
    
    function handleWhatsappVisibility() {
        if (window.scrollY > 400) {
            whatsappFloat.style.opacity = '1';
            whatsappFloat.style.pointerEvents = 'auto';
        } else {
            whatsappFloat.style.opacity = '0';
            whatsappFloat.style.pointerEvents = 'none';
        }
    }

    // Initially hidden
    whatsappFloat.style.opacity = '0';
    whatsappFloat.style.pointerEvents = 'none';
    whatsappFloat.style.transition = 'all 0.3s ease';

    window.addEventListener('scroll', handleWhatsappVisibility, { passive: true });


    // ===== SERVICE CARDS STAGGER ANIMATION =====
    const serviceCards = document.querySelectorAll('.service-card');
    
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay based on position
                const card = entry.target;
                const allCards = Array.from(serviceCards);
                const cardIndex = allCards.indexOf(card);
                const delay = (cardIndex % 3) * 100; // Stagger by column position

                setTimeout(() => {
                    card.classList.add('revealed');
                }, delay);

                serviceObserver.unobserve(card);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    serviceCards.forEach(card => {
        serviceObserver.observe(card);
    });


    // ===== WHY CARDS STAGGER =====
    const whyCards = document.querySelectorAll('.why-card');
    
    const whyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const allCards = Array.from(whyCards);
                const cardIndex = allCards.indexOf(card);
                const delay = (cardIndex % 3) * 120;

                setTimeout(() => {
                    card.classList.add('revealed');
                }, delay);

                whyObserver.unobserve(card);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    whyCards.forEach(card => {
        whyObserver.observe(card);
    });

});
