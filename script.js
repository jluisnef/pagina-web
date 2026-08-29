// 1. Funcionalidad del Menú Hamburguesa (Mobile)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Cerrar menú móvil al hacer clic en un enlace
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 2. Smooth Scrolling para enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Obtiene la sección a la que apunta el enlace
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        // Realiza el scroll suave calculando la altura del menú fijo
        window.scrollTo({
            top: targetSection.offsetTop - 70, // Restamos 70px para compensar el header
            behavior: 'smooth'
        });
    });
});

// 3. Validación y simulación de envío del Formulario
const formulario = document.getElementById('formulario-contacto');

formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue
    
    // Obtener el nombre para un mensaje personalizado
    const nombre = document.getElementById('nombre').value;
    
    // Muestra mensaje de éxito
    alert(`¡Gracias por escribirnos, ${nombre}! Hemos recibido tu mensaje y te responderemos a la brevedad.`);
    
    // Limpia los campos del formulario
    formulario.reset();
});