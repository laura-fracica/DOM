const tareaInput = document.getElementById("tareaInput");
const resultado = document.getElementById("resultado");
const lista = document.getElementById("lista");

function crearTarea(texto) {
    const item = document.createElement("li");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.addEventListener("change", () => {
        item.classList.toggle("hecha", check.checked);
    });

    const span = document.createElement("span");
    span.textContent = texto;

    const borrarBtn = document.createElement("button");
    borrarBtn.type = "button";
    borrarBtn.textContent = "✕";
    borrarBtn.setAttribute("aria-label", "Eliminar tarea");
    borrarBtn.addEventListener("click", () => item.remove());

    item.append(check, span, borrarBtn);
    return item;
}

tareaInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return; // Otra tecla: no pasa nada

    const tarea = tareaInput.value.trim();
    if (tarea === "") return;

    resultado.textContent = "Nueva tarea: " + tarea;
    lista.appendChild(crearTarea(tarea));
    tareaInput.value = "";
});
