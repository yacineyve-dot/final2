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

   
    const imgProfil = document.querySelector('.photo-profil');
    const photoOverlay = document.querySelector('.photo-overlay');
    
    if (imgProfil && imgProfil.getAttribute('src') !== 'placeholder-photo.jpg') {
        imgProfil.style.display = 'block';
        if (photoOverlay) photoOverlay.style.display = 'none';
    }
});