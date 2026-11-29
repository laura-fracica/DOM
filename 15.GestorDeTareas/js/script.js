const tareaInput = document.getElementById("tareaInput");
const prioridadSelect = document.getElementById("prioridadSelect");
const agregarBtn = document.getElementById("agregarBtn");
const aviso = document.getElementById("aviso");
const contador = document.getElementById("contador");
const listaTareas = document.getElementById("listaTareas");
const botonesFiltro = document.querySelectorAll(".filtro");

let tareas = [];
let filtroActual = "todas";
let siguienteId = 1;

function actualizarContador() {
    const pendientes = tareas.filter((tarea) => !tarea.completada).length;
    contador.textContent = "Tareas pendientes: " + pendientes;
}

function dibujarLista() {
    listaTareas.textContent = "";

    const visibles = tareas.filter((tarea) => {
        if (filtroActual === "pendientes") return !tarea.completada;
        if (filtroActual === "completadas") return tarea.completada;
        return true;
    });

    visibles.forEach((tarea) => {
        const item = document.createElement("li");
        item.classList.toggle("completada", tarea.completada);
        item.title = "Prioridad " + tarea.prioridad + " · " +
            (tarea.completada ? "Completada" : "Pendiente");

        const texto = document.createElement("span");
        texto.className = "texto";
        texto.textContent = tarea.texto;

        const etiqueta = document.createElement("span");
        etiqueta.className = "prioridad " + tarea.prioridad;
        etiqueta.textContent = tarea.prioridad;

        const completarBtn = document.createElement("button");
        completarBtn.type = "button";
        completarBtn.className = "accion completar";
        completarBtn.textContent = tarea.completada ? "Deshacer" : "Completar";
        completarBtn.addEventListener("click", () => {
            tarea.completada = !tarea.completada;
            actualizarContador();
            dibujarLista();
        });

        const eliminarBtn = document.createElement("button");
        eliminarBtn.type = "button";
        eliminarBtn.className = "accion eliminar";
        eliminarBtn.textContent = "Eliminar";
        eliminarBtn.addEventListener("click", () => {
            tareas = tareas.filter((t) => t.id !== tarea.id);
            actualizarContador();
            dibujarLista();
        });

        item.append(texto, etiqueta, completarBtn, eliminarBtn);
        listaTareas.appendChild(item);
    });
}

function agregarTarea() {
    const texto = tareaInput.value.trim();

    if (texto === "") {
        aviso.textContent = "Escribe una tarea antes de agregar.";
        tareaInput.focus();
        return;
    }

    aviso.textContent = "";

    tareas.push({
        id: siguienteId++,
        texto: texto,
        prioridad: prioridadSelect.value,
        completada: false
    });

    actualizarContador();
    dibujarLista();

    tareaInput.value = "";
    tareaInput.focus();
}

agregarBtn.addEventListener("click", agregarTarea);

tareaInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        agregarTarea();
    }
});

botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
        filtroActual = boton.dataset.filtro;

        botonesFiltro.forEach((b) => b.classList.remove("activo"));
        boton.classList.add("activo");

        dibujarLista();
    });
});

actualizarContador();
dibujarLista();