document.addEventListener("DOMContentLoaded", () => {
    const carruselLista = document.querySelector(".carrusel-lista");
    const btnIzquierda = document.querySelector(".carrusel-btn.izquierda");
    const btnDerecha = document.querySelector(".carrusel-btn.derecha");

    let desplazamiento = 0;
    const anchoProducto = 300; // Ancho fijo de cada producto
    const productosVisibles = 3; // Cantidad de productos visibles al mismo tiempo
    const totalProductos = carruselLista.children.length; // Número total de productos
    const maxDesplazamiento = anchoProducto * (totalProductos - productosVisibles);

    // Botón izquierda
    btnIzquierda.addEventListener("click", () => {
        desplazamiento += anchoProducto * productosVisibles;
        if (desplazamiento > 0) {
            desplazamiento = -maxDesplazamiento;
        }
        carruselLista.style.transform = `translateX(${desplazamiento}px)`;
    });

    // Botón derecha
    btnDerecha.addEventListener("click", () => {
        desplazamiento -= anchoProducto * productosVisibles;
        if (Math.abs(desplazamiento) > maxDesplazamiento) {
            desplazamiento = 0;
        }
        carruselLista.style.transform = `translateX(${desplazamiento}px)`;
    });
});
