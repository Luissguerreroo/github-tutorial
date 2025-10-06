document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.querySelector('.menu');

    menuBtn.addEventListener('click', function () {
        menu.classList.toggle('active');
    });
});

//Calcular dinamicamente la altura del iframe
$(document).ready(function () {
    $('#dynamicIframe').on('load', function () {
        const iframe = $(this).get(0);
        try {
            const newHeight = iframe.contentWindow.document.body.scrollHeight;
            $(this).height(newHeight);
        } catch (error) {
            console.error('Error ajustando altura del iframe:', error);
        }
    });
});

//Cada vez que se modifica la pantalla

$(window).resize(function () {
    $('#dynamicIframe').trigger('load'); // Recalcula en cambio de tamaño
});
