const aboutSection = document.querySelector('.about-section');
const skillsSection = document.querySelector('#skills');
const projectsSection = document.querySelector('#projects');
const skillCards = document.querySelectorAll('.skill-card');
const homeSection = document.querySelector('.home-section');
const contactSection = document.querySelector('#contact');
const certificateCards = document.querySelectorAll('.certificate-card img');
const modal = document.getElementById('certificateModal');
const modalImg = modal.querySelector('img');

// Show home section on load
window.addEventListener('load', () => { 
    homeSection.classList.add('show'); 
});

// Scroll animations
window.addEventListener('scroll', () => {
    const triggerPoint = window.innerHeight - 100;
    if (aboutSection.getBoundingClientRect().top < triggerPoint) aboutSection.classList.add('show');
    if (projectsSection.getBoundingClientRect().top < triggerPoint) projectsSection.classList.add('show');
    if (contactSection.getBoundingClientRect().top < triggerPoint) contactSection.classList.add('show');
});

// Show skills with delay
function showSkills() {
    skillCards.forEach((card, index) => {
        setTimeout(() => card.classList.add('show'), index * 200);
    });
}

window.addEventListener('scroll', () => {
    if (skillsSection.getBoundingClientRect().top < window.innerHeight - 100) showSkills();
});

// Navbar smooth scroll
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', e => {
        const targetId = link.getAttribute('href').replace('#','');
        const targetSection = document.getElementById(targetId);
        if(targetSection) {
            e.preventDefault();
            if(targetId === "skills") {
                skillCards.forEach(card => card.classList.remove('show'));
                void skillsSection.offsetWidth;
                showSkills();
            }
            window.scrollTo({ top: targetSection.offsetTop - 20, behavior: 'smooth' });
        }
    });
});

// Certificate modal
certificateCards.forEach(card => {
    card.addEventListener('click', () => {
        modalImg.src = card.src;
        modal.classList.add('show');
    });
});

modal.addEventListener('click', () => {
    modal.classList.remove('show');
});