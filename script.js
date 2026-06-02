// Array con las imágenes para el carrusel
let imagenesCarrusel = ["imagenes/word.png", "imagenes/excel.png", "imagenes/excel2.png", "imagenes/podcast.png", "imagenes/mantenimiento.png", "imagenes/foco.png", "imagenes/acces.png",
 "imagenes/pseint.png", "imagenes/programacion.png", "imagenes/codigo.png", "imagenes/mariposa.png", "imagenes/pantera.png", "imagenes/masqueso.png",
 "imagenes/tarjeta.png", "imagenes/logo.png"];
let indiceActual = 0;

// Función para mostrar imagen anterior
function anteriorImagen() {
    indiceActual--;
    if (indiceActual < 0) {
        indiceActual = imagenesCarrusel.length - 1;
    }
    document.getElementById("imagen-carrusel").src = imagenesCarrusel[indiceActual];
}

// Función para mostrar imagen siguiente
function siguienteImagen() {
    indiceActual++;
    if (indiceActual >= imagenesCarrusel.length) {
        indiceActual = 0;
    }
    document.getElementById("imagen-carrusel").src = imagenesCarrusel[indiceActual];
}

// Cambio automático cada 4 segundos
setInterval(siguienteImagen, 4000);

