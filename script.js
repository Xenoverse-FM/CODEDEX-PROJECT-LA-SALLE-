// 1. Mensaje de bienvenida
function welcomeMessage() {
    console.log("¡Bienvenido al Proyecto La Salle!");
    // Podríamos usar un alert o algo más sutil
    // alert("¡Bienvenido al Academic Dashboard!");
}

// 2. Cambio de color (Modo alternativo)
function changeColor() {
    document.body.classList.toggle('alt-theme');
}

// 3. Menú Responsive
function toggleMenu() {
    const menu = document.getElementById('nav-menu');
    menu.classList.toggle('active');
}

// Efecto hover extra para las cards vía JS si se desea (opcional)
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const title = card.querySelector('h2') ? card.querySelector('h2').innerText : 'Card';
            console.log('Navegando a: ' + title);
        });
    });
});
