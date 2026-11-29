const imagenGrande = document.getElementById("imagenGrande");
const titulo = document.getElementById("titulo");
const miniaturas = document.getElementById("miniaturas");

const imagenes = [
    { titulo: "Foto 1", src: "img/gato1.jpg"},
    { titulo: "Foto 2", src: "img/gato2.jpg"},
    { titulo: "Foto 3", src: "img/gato3.jpg"},
    { titulo: "Foto 4", src: "img/gato4.jpg" }
];

function seleccionar(indice, boton) {
    const imagen = imagenes[indice];

    imagenGrande.src = imagen.src;
    imagenGrande.alt = imagen.titulo;
    titulo.textContent = imagen.titulo;

    document.querySelectorAll(".miniatura").forEach((m) => {
        m.classList.remove("activa");
        m.setAttribute("aria-pressed", "false");
    });
    boton.classList.add("activa");
    boton.setAttribute("aria-pressed", "true");
}

imagenes.forEach((imagen, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "miniatura";
    boton.setAttribute("aria-label", imagen.titulo);

    const img = document.createElement("img");
    img.src = imagen.src;
    img.alt = imagen.titulo;

    boton.appendChild(img);
    boton.addEventListener("click", () => seleccionar(indice, boton));
    miniaturas.appendChild(boton);
});

seleccionar(0, miniaturas.firstElementChild);