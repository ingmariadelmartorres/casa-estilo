// Menú móvil
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
    document.querySelector('nav').classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelector('nav').classList.remove('active');
    });
});

// Formulario de reserva
document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Gracias por reservar tu cita! Te contactaremos pronto para confirmar los detalles.');
    this.reset();
});

// Formulario de contacto
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Mensaje enviado! Te responderemos a la brevedad.');
    this.reset();
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Sistema de subcategorías
document.addEventListener('DOMContentLoaded', function() {
    // Función para cambiar subcategorías
    function changeSubcategory(buttons, contents, activeCategory) {
        // Remover clase active de todos los botones
        buttons.forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Ocultar todos los contenidos
        contents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Activar botón seleccionado
        activeCategory.classList.add('active');
        
        // Mostrar contenido correspondiente
        const categoryId = activeCategory.getAttribute('data-category');
        const activeContent = document.getElementById(categoryId);
        if (activeContent) {
            activeContent.classList.add('active');
        }
    }
    
    // Configurar subcategorías para ropa
    const ropaButtons = document.querySelectorAll('#ropa .subcategory-btn');
    const ropaContents = document.querySelectorAll('#ropa .subcategory-content');
    
    ropaButtons.forEach(button => {
        button.addEventListener('click', function() {
            changeSubcategory(ropaButtons, ropaContents, this);
        });
    });
    
    // Configurar subcategorías para zapatos
    const zapatosButtons = document.querySelectorAll('#zapatos .subcategory-btn');
    const zapatosContents = document.querySelectorAll('#zapatos .subcategory-content');
    
    zapatosButtons.forEach(button => {
        button.addEventListener('click', function() {
            changeSubcategory(zapatosButtons, zapatosContents, this);
        });
    });
    
    // Configurar subcategorías para hogar
    const hogarButtons = document.querySelectorAll('#hogar .subcategory-btn');
    const hogarContents = document.querySelectorAll('#hogar .subcategory-content');
    
    hogarButtons.forEach(button => {
        button.addEventListener('click', function() {
            changeSubcategory(hogarButtons, hogarContents, this);
        });
    });
});

// Efecto de aparición al hacer scroll
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar elementos para animación
    const elementsToAnimate = document.querySelectorAll('.category-card, .product-card, .appointment-info, .appointment-form, .contact-form, .contact-info');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Agregar estilos para animaciones
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .category-card, .product-card {
        transition: all 0.3s ease, opacity 0.6s ease, transform 0.6s ease;
    }
`;
document.head.appendChild(style);