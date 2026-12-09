import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";

const PRODUCTOS_RESPALDO = [
  { id: "1", nombre: "botin", precio: 40000, img: "img/botin.jpg" },
  { id: "2", nombre: "pelota", precio: 30000, img: "img/pelota.jpg" },
  { id: "3", nombre: "remera", precio: 25000, img: "img/remera.jpg" },
  { id: "4", nombre: "short", precio: 12000, img: "img/short.jpg" },
];

const dibujarTarjetas = (lista, contenedor) => {
  contenedor.innerHTML = "";

  lista.forEach((producto) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card", "text-dark");

    const img = document.createElement("img");
    img.src = `./${producto.img}`;
    img.alt = producto.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = producto.nombre;

    const precio = document.createElement("p");
    precio.textContent = `$${producto.precio}`;

    const boton = document.createElement("button");
    boton.type = "button";
    boton.classList.add("btn", "bg-secondary", "text-dark");
    boton.textContent = "Agregar al carrito";

    boton.addEventListener("click", () => {
      agregarAlCarrito(producto);
    });

    tarjeta.appendChild(img);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(boton);

    contenedor.appendChild(tarjeta);
  });
};

const renderizarProductos = () => {
  const contenedor = document.getElementById("contenedor-tarjetas");
  if (!contenedor) return;

  fetch("./data/productos.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `No se pudo cargar productos.json (${response.status})`,
        );
      }
      return response.json();
    })
    .then((data) => {
      dibujarTarjetas(data, contenedor);
    })
    .catch((error) => {
      console.warn("Usando productos de respaldo:", error.message);
      dibujarTarjetas(PRODUCTOS_RESPALDO, contenedor);
    });
};

document.addEventListener("DOMContentLoaded", () => {
  actualizarContador(obtenerCarrito());
  renderizarProductos();
});
