const presupuestoInput = document.getElementById("presupuestoInput");
const nombreInput = document.getElementById("nombreInput");
const valorInput = document.getElementById("valorInput");
const agregarBtn = document.getElementById("agregarBtn");
const aviso = document.getElementById("aviso");
const listaGastos = document.getElementById("listaGastos");

const resumenPresupuesto = document.getElementById("resumenPresupuesto");
const resumenGastado = document.getElementById("resumenGastado");
const resumenRestante = document.getElementById("resumenRestante");
const alertaPresupuesto = document.getElementById("alertaPresupuesto");

let gastos = [];

function formatear(numero) {
    return "$" + numero.toLocaleString("es-CO");
}

function obtenerPresupuesto() {
    const valor = parseFloat(presupuestoInput.value);
    return isNaN(valor) ? 0 : valor;
}

function actualizarResumen() {
    const presupuesto = obtenerPresupuesto();
    const totalGastado = gastos.reduce((suma, gasto) => suma + gasto.valor, 0);
    const restante = presupuesto - totalGastado;

    resumenPresupuesto.textContent = formatear(presupuesto);
    resumenGastado.textContent = formatear(totalGastado);
    resumenRestante.textContent = formatear(restante);

    if (restante < 0) {
        resumenRestante.classList.add("negativo");
        alertaPresupuesto.textContent = "Has superado tu presupuesto";
    } else {
        resumenRestante.classList.remove("negativo");
        alertaPresupuesto.textContent = "";
    }
}

function dibujarLista() {
    listaGastos.textContent = "";

    gastos.forEach((gasto, indice) => {
        const item = document.createElement("li");

        const nombre = document.createElement("span");
        nombre.className = "nombre";
        nombre.textContent = gasto.nombre;

        const valor = document.createElement("span");
        valor.className = "valor";
        valor.textContent = formatear(gasto.valor);

        const borrarBtn = document.createElement("button");
        borrarBtn.type = "button";
        borrarBtn.className = "borrar";
        borrarBtn.textContent = "✕";
        borrarBtn.setAttribute("aria-label", "Quitar " + gasto.nombre);
        borrarBtn.addEventListener("click", () => {
            gastos.splice(indice, 1);
            dibujarLista();
            actualizarResumen();
        });

        item.append(nombre, valor, borrarBtn);
        listaGastos.appendChild(item);
    });
}

function agregarGasto() {
    const presupuestoTexto = presupuestoInput.value.trim();
    const nombre = nombreInput.value.trim();
    const valorTexto = valorInput.value.trim();
    const valor = parseFloat(valorTexto);

    if (presupuestoTexto === "" || isNaN(parseFloat(presupuestoTexto))) {
        aviso.textContent = "Primero escribe tu presupuesto inicial.";
        presupuestoInput.focus();
        return;
    }

    if (nombre === "") {
        aviso.textContent = "Escribe el nombre del gasto.";
        nombreInput.focus();
        return;
    }

    if (valorTexto === "" || isNaN(valor) || valor <= 0) {
        aviso.textContent = "Escribe un valor mayor que cero.";
        valorInput.focus();
        return;
    }

    aviso.textContent = "";

    gastos.push({ nombre: nombre, valor: valor });

    dibujarLista();
    actualizarResumen();

    nombreInput.value = "";
    valorInput.value = "";
    nombreInput.focus();
}

agregarBtn.addEventListener("click", agregarGasto);

presupuestoInput.addEventListener("input", actualizarResumen);

[nombreInput, valorInput].forEach((campo) => {
    campo.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            agregarGasto();
        }
    });
});

actualizarResumen();