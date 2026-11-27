
// Smooth Scrolling
document.querySelectorAll('nav a, .footer-links a').forEach(link => {
    link.addEventListener('click', function (event) {
        const targetId = this.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Dynamic Copyright Year
const yearElement = document.querySelector('.copyright');

if (yearElement) {
    yearElement.innerHTML =
        `&copy; ${new Date().getFullYear()} Dilushi Chamika. All Rights Reserved.`;
}

// Active Navigation Link
window.addEventListener('scroll', function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});
