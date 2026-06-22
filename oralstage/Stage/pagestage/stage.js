document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (!menuBtn || !navLinks) {
        console.error("Erreur : Le bouton ou les liens n'ont pas été trouvés dans le HTML.");
        return;
    }

 
    menuBtn.addEventListener('click', () => {
        
       

        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.remove('active');
            navLinks.classList.remove('active');
        });
    });
});