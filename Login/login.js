const IniciaSesion = document.querySelector('#IniciaSesion');
const Registrarse = document.querySelector('#registrarse');
const contenedor = document.querySelector('.contenedor');

Registrarse.addEventListener('click', () => {
    contenedor.classList.add('active');
});

IniciaSesion.addEventListener('click', () => {
    contenedor.classList.remove('active');
});

