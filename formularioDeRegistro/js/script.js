const registroForm = document.getElementById("registroForm");

const nombreInput = document.getElementById("nombreInput");
const correoInput = document.getElementById("correoInput");
const edadInput = document.getElementById("edadInput");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorEdad = document.getElementById("errorEdad");
const mensajeExito = document.getElementById("mensajeExito");

function mostrarError(input, parrafo, mensaje) {
    parrafo.textContent = mensaje;
    input.classList.add("invalido");
}

function limpiarError(input, parrafo) {
    parrafo.textContent = "";
    input.classList.remove("invalido");
}

registroForm.addEventListener("submit", (event) => {
    // Evita que la página se recargue
    event.preventDefault();

    mensajeExito.textContent = "";
    let formularioValido = true;

    const nombre = nombreInput.value.trim();
    if (nombre === "") {
        mostrarError(nombreInput, errorNombre, "Escribe tu nombre.");
        formularioValido = false;
    } else {
        limpiarError(nombreInput, errorNombre);
    }

    // Regla 2: el correo no puede estar vacío y debe incluir @
    const correo = correoInput.value.trim();
    if (correo === "" || !correo.includes("@")) {
        mostrarError(correoInput, errorCorreo, "Escribe un correo válido.");
        formularioValido = false;
    } else {
        limpiarError(correoInput, errorCorreo);
    }

    const edad = parseInt(edadInput.value, 10);
    if (edadInput.value.trim() === "" || isNaN(edad)) {
        mostrarError(edadInput, errorEdad, "Escribe tu edad.");
        formularioValido = false;
    } else if (edad < 18) {
        mostrarError(edadInput, errorEdad, "Debes tener 18 años o más.");
        formularioValido = false;
    } else {
        limpiarError(edadInput, errorEdad);
    }

    if (formularioValido) {
        mensajeExito.textContent = "Registro completado correctamente";
        registroForm.reset();
    }
});