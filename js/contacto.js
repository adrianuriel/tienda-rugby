import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

const FORMSPREE_URL = "https://formspree.io/f/xeakegkk";

document.addEventListener("DOMContentLoaded", () => {
  // Mantiene sincronizado el contador del carrito en el header
  actualizarContador(obtenerCarrito());

  const form = document.querySelector(".form-contacto");
  if (!form) return;

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const email = document.getElementById("email")?.value.trim();
    const mensaje = document.getElementById("mensaje")?.value.trim();

    if (!email || !mensaje) {
      if (window.Swal) {
        Swal.fire({
          icon: "warning",
          title: "Campos incompletos",
          text: "Por favor, completá tu correo y tu mensaje.",
        });
      } else {
        alert("Por favor, completá tu correo y tu mensaje.");
      }
      return;
    }

    if (FORMSPREE_URL.includes("TU_CODIGO")) {
      if (window.Swal) {
        Swal.fire({
          icon: "info",
          title: "Falta configurar Formspree",
          text: "Reemplazá TU_CODIGO en js/contacto.js por tu enlace de Formspree.",
        });
      } else {
        alert(
          "Reemplazá TU_CODIGO en js/contacto.js por tu enlace de Formspree.",
        );
      }
      return;
    }

    try {
      const respuesta = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          message: mensaje,
        }),
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo enviar el formulario");
      }

      form.reset();

      if (window.Swal) {
        Swal.fire({
          icon: "success",
          title: "¡Mensaje enviado!",
          text: "Gracias por contactarte con la tienda de rugby.",
        });
      } else {
        alert("¡Mensaje enviado! Gracias por contactarte.");
      }
    } catch (error) {
      console.error("Error al enviar contacto:", error);
      if (window.Swal) {
        Swal.fire({
          icon: "error",
          title: "Error al enviar",
          text: "Hubo un problema al enviar tu mensaje. Intentá nuevamente.",
        });
      } else {
        alert("Hubo un problema al enviar tu mensaje. Intentá nuevamente.");
      }
    }
  });
});
