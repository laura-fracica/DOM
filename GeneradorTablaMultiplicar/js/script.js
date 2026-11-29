const numeroInput = document.getElementById("numeroInput");
const generarBtn = document.getElementById("generarBtn");
const aviso = document.getElementById("aviso");
const resultado = document.getElementById("resultado");

function generarTabla() {
    const texto = numeroInput.value.trim();
    const numero = Number(texto);

    if (texto === "" || isNaN(numero)) {
        aviso.textContent = "Escribe un número antes de generar la tabla.";
        resultado.textContent = "";
        numeroInput.focus();
        return;
    }

    aviso.textContent = "";

    resultado.textContent = "";

    const tabla = document.createElement("table");

    const caption = document.createElement("caption");
    caption.textContent = "Tabla del " + numero;
    tabla.appendChild(caption);

    
    const thead = document.createElement("thead");
    const filaEncabezado = document.createElement("tr");
    ["Operación", "Resultado"].forEach((titulo) => {
        const th = document.createElement("th");
        th.textContent = titulo;
        filaEncabezado.appendChild(th);
    });
    thead.appendChild(filaEncabezado);
    tabla.appendChild(thead);

    
    const tbody = document.createElement("tbody");
    for (let i = 1; i <= 10; i++) {
        const fila = document.createElement("tr");

        const celdaOperacion = document.createElement("td");
        celdaOperacion.textContent = numero + " × " + i;

        const celdaResultado = document.createElement("td");
        celdaResultado.textContent = Math.round(numero * i * 1e10) / 1e10;

        fila.append(celdaOperacion, celdaResultado);
        tbody.appendChild(fila);
    }
    tabla.appendChild(tbody);

    resultado.appendChild(tabla);
}

generarBtn.addEventListener("click", generarTabla);

numeroInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        generarTabla();
    }
});