let precio = 400000;   // Precio por unidad
let cantidad = 0;   // Cantidad inicial
let total = 0;      // Total a pagar

// Elementos del DOM 
let precioSpan = document.querySelector(".precio-inicial");
let cantidadSpan = document.querySelector(".cantidad");
let totalSpan = document.querySelector(".valor-total");
let btnAumentar = document.querySelector("#aumentar");
let btnDisminuir = document.querySelector("#disminuir");

// Mostrar valores iniciales en pantalla
precioSpan.innerHTML = precio;
cantidadSpan.innerHTML = cantidad;
totalSpan.innerHTML = total;

// Función para actualizar el total
function actualizarTotal() {
  total = precio * cantidad;
  totalSpan.innerHTML = total;
}

//  Eventos para los botones
btnAumentar.addEventListener("click", function() {
  cantidad = cantidad + 1;
  cantidadSpan.innerHTML = cantidad;
  actualizarTotal();
});

btnDisminuir.addEventListener("click", function() {
  if (cantidad > 0) {          // Evita que sea negativo
    cantidad = cantidad - 1;
    cantidadSpan.innerHTML = cantidad;
    actualizarTotal();
  }
});