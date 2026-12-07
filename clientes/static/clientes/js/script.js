// ====== HEADER STICKY ======
const header = document.querySelector('header');

window.addEventListener('scroll', function () {
    header.classList.toggle('sticky', window.scrollY > 60);
});

// ====== CAMBIO DE IMAGEN DEL HERO ======
const imagenes = [
    STATIC_URL + 'img/consultorio.jpg',
    STATIC_URL +'img/doctor1.jpg',
    STATIC_URL + 'img/doctores2.jpg',
    STATIC_URL + 'img/receta.jpg'
];

const heroSection = document.querySelector('.hero');
const intervalo = 5000;

let indiceImagen = 0;

function cambiarImagen() {
    if (!heroSection) return;
    heroSection.style.backgroundImage = `linear-gradient(to left, 
        rgba(137,41,73,0.6), 
        rgba(67,106,172,0.6), 
        rgba(67,183,184,0.6)), url('${imagenes[indiceImagen]}')`;

    indiceImagen = (indiceImagen + 1) % imagenes.length;
}

cambiarImagen();
setInterval(cambiarImagen, intervalo);

// ====== MENÚ RESPONSIVE ======
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.menu');
let enlaces = document.querySelectorAll('.menu a');

if (menu && navbar) {
    menu.onclick = () => {
        navbar.classList.toggle('open');
        menu.classList.toggle('bx-x');
    };

    enlaces.forEach(link => {
        link.onclick = () => {
            navbar.classList.remove('open');
            menu.classList.remove('bx-x');
        };
    });
}

// ====== VALIDACIÓN DEL FORMULARIO DE CONTACTO ======
const formulario = document.getElementById('formulario-contacto');

if (formulario) {
    formulario.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        const mensajeError = document.getElementById('mensaje-error');

        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nombre === '' || correo === '' || mensaje === '') {
            mensajeError.textContent = 'Error: Todos los campos son obligatorios.';
            mensajeError.style.display = 'block';
            return;
        }

        if (!regexCorreo.test(correo)) {
            mensajeError.textContent = 'Error: Por favor, ingresa un correo electrónico válido.';
            mensajeError.style.display = 'block';
            return;
        }

        mensajeError.style.display = 'none';
        alert('¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.');
        formulario.reset();
    });
}

// Frase arriba del título 
if (document.getElementById('typed')) {
    var typed = new Typed('#typed', {
        strings: [
            'TU SALUD EN LAS MEJORES MANOS',
            'ATENCIÓN MÉDICA DE CALIDAD',
            'AGENDA TU CITA EN SEGUNDOS'
        ],
        typeSpeed: 50,
        backSpeed: 40,
        backDelay: 2000,
        startDelay: 500,
        loop: true,
        cursorChar: ""
    });
}

//  SWIPER 
const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    spaceBetween: 30,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    scrollbar: {
        el: '.swiper-scrollbar',
    },
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    
});

// ====== LÓGICA DEL FORMULARIO DE CONTACTO ======
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("formulario-contacto");
    
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault(); // Evita que la página se recargue y los datos salgan en la URL

            // Obtenemos los valores (opcional, si quisieras validarlos)
            const nombre = document.getElementById("nombre").value;
            const correo = document.getElementById("correo").value;
            const mensaje = document.getElementById("mensaje").value;
            const errorMsg = document.getElementById("mensaje-error");

            // Validación simple (por si acaso)
            if (nombre === "" || correo === "" || mensaje === "") {
                errorMsg.style.display = "block";
                errorMsg.innerText = "Por favor, llena todos los campos.";
                return;
            }

            // Si todo está bien, ocultamos el error y mostramos la alerta
            errorMsg.style.display = "none";
            alert("¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.");
            
            // Limpiamos el formulario
            form.reset();
        });
    }
});