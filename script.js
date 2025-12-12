document.addEventListener('DOMContentLoaded', () => {
    // Navigation Logic
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const hamburger = document.querySelector('.hamburger-icon');
    const navLinksContainer = document.querySelector('.nav-links');

    // Handle Link Clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Active Class Toggle for Links
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');

            // Show/Hide Sections
            const targetId = link.getAttribute('href').substring(1);
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });

            // Close Mobile Menu if open
            if (navLinksContainer.classList.contains('open')) {
                navLinksContainer.classList.remove('open');
            }
        });
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('open');
    });
});
