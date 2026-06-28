/* ============================================
   Sergio Alderete - Landing Page Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Cursor Glow Effect
    initCursorGlow();
    
    // Navbar Scroll Effect
    initNavbar();
    
    // Mobile Navigation
    initMobileNav();
    
    // Scroll Reveal Animations
    initScrollReveal();
    
    // Smooth Scroll for anchor links
    initSmoothScroll();
    
    // Staggered animations for cards
    initStaggeredAnimations();
});

/* ============================================
   Cursor Glow - Follows mouse with glow effect
   ============================================ */
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        // Smooth follow with lerp
        glowX += (mouseX - glowX) * 0.08;
        glowY += (mouseY - glowY) * 0.08;

        glow.style.left = `${glowX}px`;
        glow.style.top = `${glowY}px`;

        requestAnimationFrame(animate);
    }

    animate();

    // Disable on mobile
    if ('ontouchstart' in window) {
        glow.style.display = 'none';
    }
}

/* ============================================
   Navbar - Background on scroll
   ============================================ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const scrollThreshold = 50;

    function handleScroll() {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
}

/* ============================================
   Mobile Navigation Toggle
   ============================================ */
function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('active');
        document.body.style.overflow = links.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav when a link is clicked
    links.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            links.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !links.contains(e.target)) {
            toggle.classList.remove('active');
            links.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* ============================================
   Scroll Reveal - Intersection Observer
   ============================================ */
function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    elements.forEach(el => observer.observe(el));
}

/* ============================================
   Smooth Scroll for anchor links
   ============================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();
            
            const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
}

/* ============================================
   Staggered Animations for card groups
   ============================================ */
function initStaggeredAnimations() {
    const groups = [
        { selector: '.skill-card', delay: 100 },
        { selector: '.edu-card', delay: 100 },
        { selector: '.contact-card', delay: 80 },
    ];

    groups.forEach(({ selector, delay }) => {
        const cards = document.querySelectorAll(selector);
        if (!cards.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Find the index among siblings
                    const allCards = Array.from(cards);
                    const index = allCards.indexOf(entry.target);
                    
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * delay);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.1,
        });

        cards.forEach(card => {
            card.classList.add('reveal');
            observer.observe(card);
        });
    });
}

/* ============================================
   Active nav link highlighting on scroll
   ============================================ */
function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link:not(.btn-contact)');
    
    if (!sections.length || !navLinks.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

// Initialize active nav highlight
document.addEventListener('DOMContentLoaded', initActiveNavHighlight);

/* ============================================
   Parallax effect on hero glows (subtle)
   ============================================ */
(function initHeroParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const glow1 = hero.querySelector('.hero-glow-1');
        const glow2 = hero.querySelector('.hero-glow-2');

        if (glow1) {
            glow1.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
        }
        if (glow2) {
            glow2.style.transform = `translate(${x * -20}px, ${y * -20}px)`;
        }
    });
})();
