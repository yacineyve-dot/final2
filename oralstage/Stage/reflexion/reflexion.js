document.addEventListener('DOMContentLoaded', () => {
    
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        const links = document.querySelectorAll('.nav-links a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    
    const btnSkills = document.querySelector('.btn-skills');
    const progressBars = document.querySelectorAll('.progress');

    if (btnSkills) {
        btnSkills.addEventListener('click', () => {
            progressBars.forEach(bar => {
                const targetProgress = bar.getAttribute('data-progress');
                bar.style.width = targetProgress;
            });
        });
    }
});