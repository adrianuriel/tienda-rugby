import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito, vaciarCarritoStorage } from "./storage.js";
import { actualizarContador } from "./ui.js";

const finalizarCompra = (renderizarCallback) => {
  const carritoActual = obtenerCarrito();
  if (!carritoActual.length) return;

  const total = carritoActual.reduce(
    (acum, prod) => acum + Number(prod.precio || 0),
    0,
  );

  const confirmar = () => {
    vaciarCarritoStorage();
    actualizarContador([]);
    renderizarCallback();

    if (window.Swal) {
      Swal.fire({
        icon: "success",
        title: "¡Compra finalizada!",
        text: `Gracias por tu compra. Total abonado: $${total}.`,
      });
    } else {
      alert(`¡Compra finalizada! Gracias por tu compra. Total: $${total}.`);
    }
  };

  if (window.Swal) {
    Swal.fire({
      icon: "question",
      title: "¿Finalizar compra?",
      text: `Vas a confirmar un pedido por un total de $${total}.`,
      showCancelButton: true,
      confirmButtonText: "Sí, finalizar",
      cancelButtonText: "Cancelar",
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        confirmar();
      }
    });
  } else if (
    confirm(`¿Deseás finalizar la compra por un total de $${total}?`)
  ) {
    confirmar();
  }
};

const renderizarCarrito = () => {
  // Leemos cantidad de productos en carrito para mostrar
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  // Accedemos a los nodos del DOM
  const contenedor = document.getElementById("contenedor-carrito");
  const divAcciones = document.getElementById("acciones-carrito");
  const resumen = document.getElementById("resumen-carrito");

  // Limpiamos antes de renderizar
  if (contenedor) contenedor.innerHTML = "";
  if (divAcciones) divAcciones.innerHTML = "";
  if (resumen) resumen.innerHTML = "";

  // Si no hay productos en el carrito
  if (!carrito.length) {
    if (contenedor) {
      const mensaje = document.createElement("p");
      mensaje.classList.add("mensaje-carrito-vacio");
      mensaje.textContent = "Tu carrito está vacío 😕";
      contenedor.appendChild(mensaje);
    }
    return;
  }

  // Si hay productos en el carrito
  carrito.forEach((producto, index) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card", "text-dark");

    const img = document.createElement("img");
    img.src = `../${producto.img}`;
    img.alt = producto.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = producto.nombre;

    const precio = document.createElement("p");
    precio.textContent = `$${producto.precio}`;

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.classList.add("btn", "btn-eliminar-carrito");
    btnEliminar.textContent = "Eliminar producto";

    btnEliminar.addEventListener("click", () => {
      eliminarProducto(index);
      renderizarCarrito();
    });

    tarjeta.appendChild(img);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(btnEliminar);

    if (contenedor) contenedor.appendChild(tarjeta);
  });

  // Resumen del total en #resumen-carrito
  if (resumen) {
    const totalGeneral = carrito.reduce(
      (acum, prod) => acum + Number(prod.precio || 0),
      0,
    );
    const totalElemento = document.createElement("h2");
    totalElemento.textContent = `Total: $${totalGeneral}`;
    resumen.appendChild(totalElemento);
  }

  // Botones de acciones en #acciones-carrito
  if (divAcciones) {
    const btnVaciar = document.createElement("button");
    btnVaciar.type = "button";
    btnVaciar.classList.add("btn", "btn-vaciar-carrito");
    btnVaciar.textContent = "Vaciar carrito";

    btnVaciar.addEventListener("click", () => {
      vaciarCarrito();
      renderizarCarrito();
    });

    const btnFinalizar = document.createElement("button");
    btnFinalizar.type = "button";
    btnFinalizar.classList.add(
      "btn",
      "bg-secondary",
      "text-dark",
      "btn-finalizar-compra",
    );
    btnFinalizar.textContent = "Finalizar compra";

    btnFinalizar.addEventListener("click", () => {
      finalizarCompra(renderizarCarrito);
    });

    divAcciones.appendChild(btnVaciar);
    divAcciones.appendChild(btnFinalizar);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  renderizarCarrito();
});
