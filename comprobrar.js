"use strict";

// 1. Capturar los elementos del DOM
const formulario = document.getElementById("formEmpleado");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const movil = document.getElementById("movil");
const divErrores = document.getElementById("errores");

const campos = [nombre, email, movil];

// 2. Funciones
const limpiarErrores = () => {
    divErrores.textContent = "";

    campos.forEach((campo) => {
        campo.classList.remove("invalido");
    });
};

const validarCampos = () => {
    limpiarErrores();
    const errores = [];

    const textoNombre = nombre.value.trim();
    const textoEmail = email.value.trim();
    const textoMovil = movil.value.trim();

    const patronNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{4,}$/;
    const patronEmail = /^[A-Z0-9._%+-]+@itaca\.es$/i;
    const patronMovil = /^[67]\d{8}$/;

    if (textoNombre === "") {
        errores.push("El nombre es obligatorio.");
        nombre.classList.add("invalido");
    } else if (!patronNombre.test(textoNombre)) {
        errores.push("El nombre debe tener al menos 4 letras, sin espacios ni números.");
        nombre.classList.add("invalido");
    }

    if (textoEmail === "") {
        errores.push("El correo electrónico es obligatorio.");
        email.classList.add("invalido");
    } else if (!patronEmail.test(textoEmail)) {
        errores.push("El correo debe tener el formato usuario@itaca.es.");
        email.classList.add("invalido");
    }

    if (textoMovil === "") {
        errores.push("El teléfono móvil es obligatorio.");
        movil.classList.add("invalido");
    } else if (!patronMovil.test(textoMovil)) {
        errores.push("El móvil debe tener 9 cifras y empezar por 6 o 7.");
        movil.classList.add("invalido");
    }

    if (errores.length > 0) {
        divErrores.textContent = "Corrige los siguientes errores:\n• " + errores.join("\n• ");
    }

    return errores.length === 0;
};

const comprobarFormulario = (event) => {
    // Demostración sin servidor: evitamos el envío real.
    event.preventDefault();

    if (validarCampos()) {
        Swal.fire({
            title: "Datos Enviados",
            icon: "success",
            confirmButtonText: "Aceptar",
            confirmButtonColor: "#245e3e"
        });
    }
};

const mostrarErroresHtml = (event) => {
    // Ante un error HTML5, el navegador no dispara submit.
    // Mostramos los errores en nuestro div en lugar de mensajes nativos.
    event.preventDefault();
    validarCampos();
};

// 3. Listeners
formulario.addEventListener("submit", comprobarFormulario);
formulario.addEventListener("invalid", mostrarErroresHtml, true);
formulario.addEventListener("reset", limpiarErrores);
