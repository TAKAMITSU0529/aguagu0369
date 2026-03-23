/* ========================================
   MAIN JS — Agument Recruit Site
   Premium Redesign
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ========================================
    // 1. Header Scroll Effect
    // ========================================
    const header = document.getElementById('header');

    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll(); // Initial check

    // ========================================
    // 2. Hamburger Menu
    // ========================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('is-active');
            mobileMenu.classList.toggle('is-active');
            document.body.style.overflow = mobileMenu.classList.contains('is-active') ? 'hidden' : '';
        });

        // Close menu on link click
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('is-active');
                mobileMenu.classList.remove('is-active');
                document.body.style.overflow = '';
            });
        });
    }

    // ========================================
    // 3. Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // 4. Scroll Fade-In Animation
    // ========================================
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .zoom-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // ========================================
    // 5. Active Nav Highlight
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.header__nav-link');

    const highlightNav = () => {
        const scrollY = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('is-active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('is-active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    // ========================================
    // 6. Hero Parallax Effect
    // ========================================
    const hero = document.querySelector('.hero');
    if (hero) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrolled = window.scrollY;
                    const heroHeight = hero.offsetHeight;
                    if (scrolled < heroHeight) {
                        const parallaxValue = scrolled * 0.3;
                        hero.style.setProperty('--parallax-y', `${parallaxValue}px`);
                        // Fade out hero content as scroll progresses
                        const heroContent = hero.querySelector('.hero__content');
                        if (heroContent) {
                            const opacity = 1 - (scrolled / heroHeight) * 1.5;
                            heroContent.style.opacity = Math.max(0, opacity);
                            heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
                        }
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    // ========================================
    // 7. Counter Animation for Stats
    // ========================================
    const statNumbers = document.querySelectorAll('.about__stat-number');

    const animateCounter = (el) => {
        const text = el.childNodes[0].textContent.trim();
        const number = parseInt(text);
        if (isNaN(number)) return;

        const duration = 2000;
        const start = performance.now();
        const span = el.querySelector('span');
        const spanText = span ? span.outerHTML : '';

        const step = (timestamp) => {
            const progress = Math.min((timestamp - start) / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * number);
            el.innerHTML = current + spanText;
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // ========================================
    // 8. Contact Form (basic validation UI)
    // ========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Basic visual feedback
            const submitBtn = contactForm.querySelector('.contact__form-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '送信中...';
            submitBtn.disabled = true;

            // Simulate submission (replace with actual form handler)
            setTimeout(() => {
                submitBtn.innerHTML = '✓ 送信完了';
                submitBtn.style.background = '#4CAF50';

                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }

    // ========================================
    // 9. MEMBER Marquee duplication
    // ========================================
    const marqueeTrack = document.querySelector('.member__marquee-track');
    if (marqueeTrack) {
        // Duplicate content for seamless scroll
        const items = marqueeTrack.innerHTML;
        marqueeTrack.innerHTML = items + items;
    }

    // ========================================
    // 10. Hide .hide-sp class on mobile
    // ========================================
    const style = document.createElement('style');
    style.textContent = `
    @media (max-width: 768px) {
      .hide-sp { display: none !important; }
    }
  `;
    document.head.appendChild(style);

});
