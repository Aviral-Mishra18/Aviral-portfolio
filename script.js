// Navigation tab switching
const navItems = document.querySelectorAll('.nav-list li');
const sections = document.querySelectorAll('.section');

navItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        // Remove active from all nav items and sections
        navItems.forEach(i => i.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        // Add active to clicked nav and corresponding section
        item.classList.add('active');
        sections[index].classList.add('active');
    });
});

// Resume tabs
const resumeTabs = document.querySelectorAll('.resume-list');
const resumeBoxes = document.querySelectorAll('.resume-box');

resumeTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        resumeTabs.forEach(t => t.classList.remove('active'));
        resumeBoxes.forEach(box => box.classList.remove('active'));

        tab.classList.add('active');
        resumeBoxes[index].classList.add('active');
    });
});

// Portfolio tabs
const portfolioTabs = document.querySelectorAll('.portfolio-list');
const portfolioBoxes = document.querySelectorAll('.portfolio-box');

portfolioTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        portfolioTabs.forEach(t => t.classList.remove('active'));
        portfolioBoxes.forEach(box => box.classList.remove('active'));

        tab.classList.add('active');
        portfolioBoxes[index].classList.add('active');
    });
});

// Theme toggle
const toggleThemeCheckbox = document.getElementById('toggle-theme');

toggleThemeCheckbox.addEventListener('change', () => {
    if (toggleThemeCheckbox.checked) {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
});

// Typed effect for name and role (simple version)
const typedName = document.getElementById('typed-name');
const typedRole = document.getElementById('typed-role');

const roles = ['Engagement Manager', 'Frontend Developer', 'Full Stack Developer', 'UI/UX Designer'];
let roleIndex = 0;
let charIndex = 0;
let typingDelay = 150;
let erasingDelay = 100;
let newTextDelay = 2000;

function typeRole() {
    if (charIndex < roles[roleIndex].length) {
        typedRole.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeRole, typingDelay);
    } else {
        setTimeout(eraseRole, newTextDelay);
    }
}

function eraseRole() {
    if (charIndex > 0) {
        typedRole.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseRole, erasingDelay);
    } else {
        roleIndex++;
        if (roleIndex >= roles.length) roleIndex = 0;
        setTimeout(typeRole, typingDelay + 1100);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (roles.length) setTimeout(typeRole, newTextDelay + 250);
});
