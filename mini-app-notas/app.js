// =======================
// SELECCIÓN DE ELEMENTOS
// =======================

// Seleccionamos el input
const inputNota = document.getElementById("inputNota");

// Seleccionamos el botón
const btnAgregar = document.querySelector("#btnAgregar");

// Seleccionamos la lísta
const listaNotas = document.getElementById("listaNotas");

// Verificamos en la consola
console.log(inputNota);
console.log(btnAgregar);
console.log(listaNotas);

// ======================
// ARRAY DE NOTAS
// ======================

// Recuperamos notas guardadas o usamos array vacio
let notas = JSON.parse(localStorage.getItem("notas")) || [];

// ========================
// FUNCIÓN PARA RENDERIZAR
// ========================

function renderizarNotas(){

    // Limpiamos la lista antes de volver a pintar
    listaNotas.innerHTML = "";

    // Recorremos las notas
    notas.forEach((nota, index) => {

        // Creamos el li
        const li = document.createElement("li");

        // Agregamos el texto
        li.textContent = nota;

        // Creamos boton eliminar
        const btnEliminar = document.createElement("button");

        btnEliminar.textContent = "Eliminar";

        // Evento para eliminar
        btnEliminar.addEventListener("click", () => {

            eliminarNota(index);
        });

        // Agregamos botón al li
        li.appendChild(btnEliminar);

        // Agregamos li a la ul
        listaNotas.appendChild(li);
    });

    console.log(`Se renderizaron ${notas.length} notas`);
}
    // =====================
    // ELIMINAR NOTA
    // =====================

    function eliminarNota(index) {
        
        console.log(`Se eliminó la nota: ${notas[index]}`);

        // Eliminamos del array
        notas.splice(index, 1);

        // Guardamos nuevamente
        guardarNotas();

        // Volvemos a renderizar
        renderizarNotas();
    }


// =========================
// GUARDAR EN LOCAL STORAGE
// =========================

function guardarNotas(){
    localStorage.setItem(
        "notas",
        JSON.stringify(notas)
    );

    console.log("Notas guardadas en LocalStorage");
}

// =========================
// EVENTO AGREGAR
// =========================

btnAgregar.addEventListener("click", () => {
    
    // Eliminamos espacios
    const textoNota = inputNota.value.trim();

    // Validación
    if (textoNota === ""){

        alert("Por favor escribe una nota");

        return;
    }

    // Agregamos al array
    notas.push(textoNota);

    console.log(`Se agregó la nota: ${textoNota}`);

    // Guardamos
    guardarNotas();

    // Renderizamos
    renderizarNotas();

    // Limpiamos input
    inputNota.value = "";

    // Focus nuevamente
    inputNota.focus();
});

// =========================
// CARGAR NOTAS AL INICIO
// =========================

renderizarNotas();

console.log(`Se cargaron ${notas.length} notas`);