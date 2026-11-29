const passwordInput = document.getElementById("passwordInput");
const ayuda = document.getElementById("ayuda");

const clases = ["corta", "aceptable", "fuerte"];

function mostrarEstado(texto, clase) {
    ayuda.textContent = texto;
    ayuda.classList.remove(...clases);
    if (clase) {
        ayuda.classList.add(clase);
    }
}

passwordInput.addEventListener("input", () => {
    const longitud = passwordInput.value.length;

    if (longitud === 0) {
        mostrarEstado("Escribe una contraseña.", "");
    } else if (longitud < 6) {
        mostrarEstado("Contraseña muy corta", "corta");
    } else if (longitud < 10) {
        mostrarEstado("Contraseña aceptable", "aceptable");
    } else {
        mostrarEstado("Contraseña fuerte", "fuerte");
    }
});
