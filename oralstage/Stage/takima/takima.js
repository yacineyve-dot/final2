document.addEventListener('DOMContentLoaded', () => {

    // === MENU BURGER ===
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // === INTERSECTION OBSERVER — apparition au scroll ===
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
                setTimeout(() => el.classList.add('visible'), delay);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.stat-card, .info-card, .value-card').forEach(el => {
        observer.observe(el);
    });

    // === COMPTEUR ANIMÉ pour les chiffres clés ===
    const counters = document.querySelectorAll('.stat-number');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                const duration = 1400;
                const start = performance.now();

                const update = (now) => {
                    const progress = Math.min((now - start) / duration, 1);
                    // Easing: ease-out cubic
                    const ease = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(ease * target);
                    if (progress < 1) requestAnimationFrame(update);
                };

                requestAnimationFrame(update);
                countObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => countObserver.observe(c));
});