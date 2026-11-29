const pesoInput = document.getElementById("pesoInput");
const estaturaInput = document.getElementById("estaturaInput");
const calcularBtn = document.getElementById("calcularBtn");
const resultado = document.getElementById("resultado");

const clasesIMC = ["bajo", "normal", "sobrepeso", "obesidad", "error"];

function mostrarMensaje(texto, clase) {
    resultado.textContent = texto;
    resultado.classList.remove(...clasesIMC);
    resultado.classList.add(clase);
}

function calcularIMC() {
    const peso = parseFloat(pesoInput.value);
    const estatura = parseFloat(estaturaInput.value);

    if (isNaN(peso) || peso <= 0) {
        mostrarMensaje("Ingresa un peso válido en kilogramos.", "error");
        pesoInput.focus();
        return;
    }

    if (isNaN(estatura) || estatura <= 0) {
        mostrarMensaje("Ingresa una estatura válida en metros.", "error");
        estaturaInput.focus();
        return;
    }

    const imc = peso / (estatura * estatura);

    // Reto extra: color según el rango (cambia los números si en clase definieron otros)
    let clase;
    if (imc < 18.5) {
        clase = "bajo";
    } else if (imc < 25) {
        clase = "normal";
    } else if (imc < 30) {
        clase = "sobrepeso";
    } else {
        clase = "obesidad";
    }

    mostrarMensaje("Tu IMC es " + imc.toFixed(2), clase);
}

calcularBtn.addEventListener("click", calcularIMC);
