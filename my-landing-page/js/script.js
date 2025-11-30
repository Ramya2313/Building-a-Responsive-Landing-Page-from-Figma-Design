// Step 6: Add Basic JavaScript Interactivity

// 1. Mobile menu toggle logic
const menuBtn = document.querySelector('.menu-btn');
const navMenu = document.querySelector('.nav-menu'); // Ensure your HTML uses this class for the menu

if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('open');
        navMenu.classList.toggle('show'); // Use a CSS class to control visibility/style
    });
}

// 2. Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Prevent default anchor click behavior
        e.preventDefault(); 

        // Smoothly scroll to the target element
        const targetElement = document.querySelector(this.getAttribute('href'));
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});