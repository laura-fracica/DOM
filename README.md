# Ejercicios de manipulación del DOM

Colección de 15 ejercicios prácticos de JavaScript para practicar la manipulación del DOM: seleccionar elementos, escuchar eventos, cambiar contenido y estilos, y crear elementos dinámicamente. Cada ejercicio usa HTML, CSS y JavaScript puros, sin librerías ni frameworks.

## Ejercicios

| # | Carpeta | Descripción | Conceptos principales |
|---|---------|-------------|-----------------------|
| 1 | `Saludo` | Saluda al usuario por su nombre y valida que no esté vacío. | `click`, `keydown`, `value`, `classList` |
| 2 | `ContadorDeClics` | Suma clics, reinicia y pinta el número de verde al llegar a 10. | `click`, `textContent`, `classList.toggle` |
| 3 | `VistaPrevia` | Muestra en vivo lo que se escribe en un textarea. | evento `input`, `textContent` |
| 4 | `CambiadorDeColor` | Cambia el fondo de una tarjeta según la opción de un select. | evento `change`, `classList.add/remove` |
| 5 | `MensajeEnter` | Muestra una tarea al presionar Enter y la agrega a una lista con casilla y botón de borrar. | `event.key`, `createElement`, `appendChild` |
| 6 | `CalculadoraIMC` | Calcula el índice de masa corporal y colorea el resultado según el rango. | `parseFloat`, `isNaN`, validación |
| 7 | `FuerzaContrasena` | Indica si la contraseña es corta, aceptable o fuerte mientras se escribe. | evento `input`, `value.length` |
| 8 | `ListaDeCompras` | Agrega productos a una lista sin reemplazar los anteriores. | `createElement`, `appendChild`, `remove` |
| 9 | `PerfilEnVivo` | Actualiza una tarjeta de perfil desde un formulario. | `input`, atributo `src`, evento `error` |
| 10 | `Semaforo` | Simula un semáforo con tres botones; solo una luz queda encendida. | `classList`, `forEach` |
| 11 | `FormularioRegistro` | Valida nombre, correo y edad, y muestra cada error bajo su campo. | evento `submit`, `preventDefault` |
| 12 | `TablaMultiplicar` | Genera la tabla de multiplicar de un número dentro de una tabla HTML. | `createElement`, bucle `for` |
| 13 | `Galeria` | Cambia la imagen principal al hacer clic en una miniatura. | `click`, `classList`, arreglo de objetos |
| 14 | `Presupuesto` | Registra gastos y calcula el dinero restante, con alerta si se supera. | arreglos, `reduce`, `toLocaleString` |
| 15 | `Tareas` | Gestor de tareas con prioridad, contador, eliminar y filtros. | estado en arreglo, `filter`, `dataset`, `title` |

## Estructura del proyecto

Cada ejercicio vive en su propia carpeta con tres archivos:

```
NombreDelEjercicio/
├── index.html
├── styles.css
└── script.js
```

## Cómo ejecutarlos

1. Clona el repositorio:
   ```bash
   git clone <URL-del-repositorio>
   ```
2. Abre la carpeta en Visual Studio Code.
3. Instala la extensión **Live Server**.
4. Haz clic derecho sobre el `index.html` del ejercicio que quieras probar y elige **Open with Live Server**.

También puedes abrir el `index.html` directamente en el navegador.

## Qué se practica

- **Seleccionar elementos:** `getElementById`, `querySelectorAll`.
- **Escuchar eventos:** `click`, `input`, `change`, `keydown`, `submit`, `load`, `error`.
- **Modificar contenido:** `textContent`, `value`, `src`, `title`.
- **Modificar estilos con clases:** `classList.add`, `remove` y `toggle`.
- **Crear y eliminar elementos:** `createElement`, `append`, `appendChild`, `remove`.
- **Validar datos:** campos vacíos, números válidos, rangos y formato de correo, con avisos dentro de la página.
- **Manejar estado:** guardar datos en arreglos y volver a dibujar la interfaz cuando cambian.

## Autora

Laura Vanesa Fracica 

## Pagina
https://laura-fracica.github.io/DOM/
