console.log("semáforo cargado");

const luzRoja = document.getElementById("luzRoja");
const luzAmarilla = document.getElementById("luzAmarilla");
const luzVerde = document.getElementById("luzVerde");
const estado = document.getElementById("estado");

const rojoBtn = document.getElementById("rojoBtn");
const amarilloBtn = document.getElementById("amarilloBtn");
const verdeBtn = document.getElementById("verdeBtn");

const luces = [luzRoja, luzAmarilla, luzVerde];

function encender(luz, mensaje) {
    // Apaga todas las luces anteriores
    luces.forEach((l) => l.classList.remove("encendida"));

    // Enciende solo la elegida
    luz.classList.add("encendida");
    estado.textContent = mensaje;
}

rojoBtn.addEventListener("click", () => encender(luzRoja, "Detente"));
amarilloBtn.addEventListener("click", () => encender(luzAmarilla, "Precaución"));
verdeBtn.addEventListener("click", () => encender(luzVerde, "Puedes avanzar"));