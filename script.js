// Cuando la página cargue, se llamará a la función inicializarGaleria()
window.onload = inicializarGaleria;

// Función que se ejecuta cuando la página termina de cargar
function inicializarGaleria() {
  console.log("Evento onload disparado: inicializando galería");

  // Obtiene todas las imágenes dentro del contenedor .gallery
  const imagenes = document.querySelectorAll(".gallery img");

  // Recorre cada imagen con un bucle FOR
  for (let i = 0; i < imagenes.length; i++) {
    // Añade el atributo tabindex a cada imagen
    imagenes[i].setAttribute("tabindex", "0");
  }

  console.log("Atributos tabindex añadidos correctamente a todas las imágenes");
}

//FUNCIÓN PRINCIPAL PRA MOSTRAR IMAGEN
function upDate(previewPic) {
  console.log("Evento disparado!");
  console.log("Alt:", previewPic.alt);
  console.log("Src:", previewPic.src);

  // Cambiar texto y fondo del viewer
  const viewer = document.getElementById("viewer");
  viewer.innerHTML = "";
  viewer.style.backgroundImage = "url('" + previewPic.src + "')";

  //Cambiar fondo del contenerdor #image (si lo usa)
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

// FUNCIÓN PARA RESTAURAR VISTA
function deshacer() {
  const viewer = document.getElementById("viewer");
  viewer.innerHTML = "Pase el ratón por encima de una imagen para mostrarla aquí";
  viewer.style.backgroundImage = "url('')";

  //Restaurar imagen por defecto en #image
  document.getElementById("image").style.backgroundImage = "url('default.jpeg')";
}