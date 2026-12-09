document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('#menu-button');
    const navMenu = document.querySelector('#animate-nav');

    if (menuButton && navMenu) {
        menuButton.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            
            
            if (navMenu.classList.contains('open')) {
                menuButton.textContent = '✕';
                menuButton.setAttribute('aria-label', 'Close Navigation Menu');
            } else {
                menuButton.textContent = '☰';
                menuButton.setAttribute('aria-label', 'Open Navigation Menu');
            }
        });
    }

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navigation a');

    navLinks.forEach((link) => {
        const linkPage = link.getAttribute('href').split('/').pop();
        if (linkPage === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });
});