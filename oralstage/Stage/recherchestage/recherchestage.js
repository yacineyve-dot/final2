document.addEventListener("DOMContentLoaded", () => {
    
    const counters = document.querySelectorAll('.stat-number');
    const speed = 60; 

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText.replace('%', '');
            const inc = target / speed;

            if (count < target) {
                const nextCount = Math.ceil(count + inc);
                counter.innerText = target === 100 ? nextCount + "%" : nextCount;
                setTimeout(updateCount, 25);
            } else {
                counter.innerText = target === 100 ? target + "%" : target;
            }
        };
        updateCount();
    });

    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
});