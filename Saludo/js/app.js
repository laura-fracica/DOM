const nombreInput = document.getElementById("nombreInput");
const saludarBtn = document.getElementById("saludarBtn");
const mensajeSaludo = document.getElementById("mensajeSaludo");

function mostrarSaludo() {
    const nombre = nombreInput.value.trim();

    mensajeSaludo.classList.remove("exito", "error");

    if (nombre === "") {
        mensajeSaludo.textContent = "Primero ingresa tu nombre.";
        mensajeSaludo.classList.add("error");
        nombreInput.focus();
        return;
    }

    mensajeSaludo.textContent = `¡Hola, ${nombre}! Te damos la bienvenida.`;
    mensajeSaludo.classList.add("exito");
    nombreInput.value = "";
}

saludarBtn.addEventListener("click", mostrarSaludo);

nombreInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        mostrarSaludo();
    }
});
