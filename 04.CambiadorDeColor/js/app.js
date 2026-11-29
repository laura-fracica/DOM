const colorSelect = document.getElementById("colorSelect");
const tarjeta = document.getElementById("tarjeta");

const colores = ["azul", "verde", "amarillo", "rosa"];

colorSelect.addEventListener("change", () => {
    // Quita cualquier color anterior
    tarjeta.classList.remove(...colores);

    // Agrega el nuevo (si eligió uno)
    if (colorSelect.value !== "") {
        tarjeta.classList.add(colorSelect.value);
    }
});
