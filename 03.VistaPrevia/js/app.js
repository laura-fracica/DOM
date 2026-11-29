const textoInput = document.getElementById("textoInput");
const vistaPrevia = document.getElementById("vistaPrevia");

textoInput.addEventListener("input", () => {
    vistaPrevia.textContent = textoInput.value;
});
