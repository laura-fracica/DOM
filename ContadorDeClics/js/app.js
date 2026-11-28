const contador = document.getElementById("contador");
const sumarBtn = document.getElementById("sumarBtn");
const reiniciarBtn = document.getElementById("reiniciarBtn");

let cuenta = 0;

function actualizarContador() {
    contador.textContent = cuenta;

    // Reto extra: verde al llegar a 10 clics
    contador.classList.toggle("meta", cuenta >= 10);
}

sumarBtn.addEventListener("click", () => {
    cuenta++;
    actualizarContador();
});

reiniciarBtn.addEventListener("click", () => {
    cuenta = 0;
    actualizarContador();
});
