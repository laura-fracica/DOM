const productoInput = document.getElementById("productoInput");
const agregarBtn = document.getElementById("agregarBtn");
const aviso = document.getElementById("aviso");
const lista = document.getElementById("lista");

function agregarProducto() {
    const producto = productoInput.value.trim();

    // Reto extra: no permitir vacíos, aviso dentro de la página
    if (producto === "") {
        aviso.textContent = "Escribe un producto antes de agregar.";
        productoInput.focus();
        return;
    }

    aviso.textContent = "";

    const item = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = producto;

    const borrarBtn = document.createElement("button");
    borrarBtn.type = "button";
    borrarBtn.className = "borrar";
    borrarBtn.textContent = "✕";
    borrarBtn.setAttribute("aria-label", "Quitar " + producto);
    borrarBtn.addEventListener("click", () => item.remove());

    item.append(texto, borrarBtn);
    lista.appendChild(item);

    productoInput.value = "";
    productoInput.focus();
}

agregarBtn.addEventListener("click", agregarProducto);

productoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        agregarProducto();
    }
});
