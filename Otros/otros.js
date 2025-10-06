document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Alternar la clase "active" para mostrar/ocultar la respuesta
            item.classList.toggle('active');

            // Asegurarnos de cerrar los demás elementos
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Ajustar la altura del iframe
            const iframe = window.parent.document.getElementById('dynamicIframe');
            if (iframe) {
                iframe.style.height =
                    iframe.contentWindow.document.body.scrollHeight + 'px';
            }
        });
    });
});
