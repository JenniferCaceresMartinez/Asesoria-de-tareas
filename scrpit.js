// Animación simple al hacer scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '1rem 5%';
        navbar.style.background = '#ffffffef';
    } else {
        navbar.style.padding = '1.5rem 5%';
        navbar.style.background = '#ffffff';
    }
});

// Validación de clicks en servicios
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        console.log("Usuario interesado en: " + card.querySelector('h3').innerText);
    });
});