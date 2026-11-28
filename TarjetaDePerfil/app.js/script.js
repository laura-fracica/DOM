console.log("app.js cargado");

const nombreInput = document.getElementById("nombreInput");
const profesionInput = document.getElementById("profesionInput");
const fotoInput = document.getElementById("fotoInput");
const avisoFoto = document.getElementById("avisoFoto");
const actualizarBtn = document.getElementById("actualizarBtn");

const nombrePerfil = document.getElementById("nombrePerfil");
const profesionPerfil = document.getElementById("profesionPerfil");
const avatar = document.getElementById("avatar");
const fotoPerfil = document.getElementById("fotoPerfil");

const NOMBRE_POR_DEFECTO = "Tu nombre";
const PROFESION_POR_DEFECTO = "Tu profesión";

function mostrarAvatar() {
    fotoPerfil.hidden = true;
    avatar.hidden = false;
}

function mostrarFoto() {
    fotoPerfil.hidden = false;
    avatar.hidden = true;
}

function actualizarNombre() {
    const nombre = nombreInput.value.trim();
    nombrePerfil.textContent = nombre === "" ? NOMBRE_POR_DEFECTO : nombre;
    avatar.textContent = nombre === "" ? "?" : nombre.charAt(0).toUpperCase();
}

function actualizarProfesion() {
    const profesion = profesionInput.value.trim();
    profesionPerfil.textContent = profesion === "" ? PROFESION_POR_DEFECTO : profesion;
}

function actualizarFoto() {
    const url = fotoInput.value.trim();
    avisoFoto.textContent = "";

    if (url === "") {
        fotoPerfil.removeAttribute("src");
        mostrarAvatar();
        return;
    }

    fotoPerfil.src = url;
}

function actualizarTarjeta() {
    actualizarNombre();
    actualizarProfesion();
    actualizarFoto();
}

nombreInput.addEventListener("input", actualizarNombre);
profesionInput.addEventListener("input", actualizarProfesion);
fotoInput.addEventListener("input", actualizarFoto);
actualizarBtn.addEventListener("click", actualizarTarjeta);

fotoPerfil.addEventListener("load", mostrarFoto);

fotoPerfil.addEventListener("error", () => {
    mostrarAvatar();
    avisoFoto.textContent = "No se pudo cargar esa imagen. Revisa la URL.";
});