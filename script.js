// ==========================================
// INFORMACIÓN DE LOS 32 DIENTES
// ==========================================

const dientes = [

    // ==========================
    // SUPERIOR DERECHO
    // ==========================

    {
        numero: "18",
        nombre: "Tercer molar superior derecho",
        tipo: "Molar",
        funcion: "Ayuda a triturar y moler los alimentos.",
        dato: "También es conocido como muela del juicio."
    },

    {
        numero: "17",
        nombre: "Segundo molar superior derecho",
        tipo: "Molar",
        funcion: "Ayuda a triturar los alimentos antes de tragarlos.",
        dato: "Tiene una superficie amplia con varias cúspides."
    },

    {
        numero: "16",
        nombre: "Primer molar superior derecho",
        tipo: "Molar",
        funcion: "Es uno de los principales dientes encargados de triturar los alimentos.",
        dato: "Es un diente muy importante durante la masticación."
    },

    {
        numero: "15",
        nombre: "Segundo premolar superior derecho",
        tipo: "Premolar",
        funcion: "Ayuda a aplastar y triturar los alimentos.",
        dato: "Se encuentra entre el primer premolar y el primer molar."
    },

    {
        numero: "14",
        nombre: "Primer premolar superior derecho",
        tipo: "Premolar",
        funcion: "Participa en la trituración de los alimentos.",
        dato: "Está situado después del canino."
    },

    {
        numero: "13",
        nombre: "Canino superior derecho",
        tipo: "Canino",
        funcion: "Ayuda principalmente a desgarrar los alimentos.",
        dato: "Los caninos tienen una punta característica."
    },

    {
        numero: "12",
        nombre: "Incisivo lateral superior derecho",
        tipo: "Incisivo",
        funcion: "Ayuda a cortar los alimentos.",
        dato: "Está junto al incisivo central."
    },

    {
        numero: "11",
        nombre: "Incisivo central superior derecho",
        tipo: "Incisivo",
        funcion: "Corta los alimentos durante el primer mordisco.",
        dato: "Está situado en la parte frontal de la boca."
    },


    // ==========================
    // SUPERIOR IZQUIERDO
    // ==========================

    {
        numero: "21",
        nombre: "Incisivo central superior izquierdo",
        tipo: "Incisivo",
        funcion: "Ayuda a cortar los alimentos.",
        dato: "Trabaja junto al incisivo central del lado contrario."
    },

    {
        numero: "22",
        nombre: "Incisivo lateral superior izquierdo",
        tipo: "Incisivo",
        funcion: "Ayuda a cortar y separar los alimentos.",
        dato: "Está situado junto al incisivo central."
    },

    {
        numero: "23",
        nombre: "Canino superior izquierdo",
        tipo: "Canino",
        funcion: "Ayuda a desgarrar los alimentos.",
        dato: "Tiene una forma puntiaguda."
    },

    {
        numero: "24",
        nombre: "Primer premolar superior izquierdo",
        tipo: "Premolar",
        funcion: "Ayuda a aplastar y triturar los alimentos.",
        dato: "Está entre el canino y el segundo premolar."
    },

    {
        numero: "25",
        nombre: "Segundo premolar superior izquierdo",
        tipo: "Premolar",
        funcion: "Participa en la trituración de los alimentos.",
        dato: "Se encuentra delante del primer molar."
    },

    {
        numero: "26",
        nombre: "Primer molar superior izquierdo",
        tipo: "Molar",
        funcion: "Tritura y muele los alimentos.",
        dato: "Es uno de los dientes más importantes para la masticación."
    },

    {
        numero: "27",
        nombre: "Segundo molar superior izquierdo",
        tipo: "Molar",
        funcion: "Ayuda a triturar los alimentos.",
        dato: "Se encuentra detrás del primer molar."
    },

    {
        numero: "28",
        nombre: "Tercer molar superior izquierdo",
        tipo: "Molar",
        funcion: "Puede participar en la trituración de los alimentos.",
        dato: "Es conocido como muela del juicio."
    },


    // ==========================
    // INFERIOR IZQUIERDO
    // ==========================

    {
        numero: "38",
        nombre: "Tercer molar inferior izquierdo",
        tipo: "Molar",
        funcion: "Puede ayudar a triturar los alimentos.",
        dato: "Es otra de las conocidas muelas del juicio."
    },

    {
        numero: "37",
        nombre: "Segundo molar inferior izquierdo",
        tipo: "Molar",
        funcion: "Tritura los alimentos durante la masticación.",
        dato: "Se encuentra detrás del primer molar."
    },

    {
        numero: "36",
        nombre: "Primer molar inferior izquierdo",
        tipo: "Molar",
        funcion: "Tritura y muele los alimentos.",
        dato: "Tiene una superficie amplia para la masticación."
    },

    {
        numero: "35",
        nombre: "Segundo premolar inferior izquierdo",
        tipo: "Premolar",
        funcion: "Ayuda a aplastar y triturar los alimentos.",
        dato: "Está ubicado delante del segundo molar."
    },

    {
        numero: "34",
        nombre: "Primer premolar inferior izquierdo",
        tipo: "Premolar",
        funcion: "Ayuda en la trituración de los alimentos.",
        dato: "Está situado entre el canino y el segundo premolar."
    },

    {
        numero: "33",
        nombre: "Canino inferior izquierdo",
        tipo: "Canino",
        funcion: "Ayuda a desgarrar los alimentos.",
        dato: "Tiene una forma puntiaguda."
    },

    {
        numero: "32",
        nombre: "Incisivo lateral inferior izquierdo",
        tipo: "Incisivo",
        funcion: "Ayuda a cortar los alimentos.",
        dato: "Está junto al incisivo central inferior."
    },

    {
        numero: "31",
        nombre: "Incisivo central inferior izquierdo",
        tipo: "Incisivo",
        funcion: "Ayuda a cortar los alimentos.",
        dato: "Está ubicado en la parte frontal de la mandíbula."
    },


    // ==========================
    // INFERIOR DERECHO
    // ==========================

    {
        numero: "41",
        nombre: "Incisivo central inferior derecho",
        tipo: "Incisivo",
        funcion: "Corta los alimentos.",
        dato: "Se encuentra en la parte frontal de la mandíbula."
    },

    {
        numero: "42",
        nombre: "Incisivo lateral inferior derecho",
        tipo: "Incisivo",
        funcion: "Ayuda a cortar y separar los alimentos.",
        dato: "Está al lado del incisivo central."
    },

    {
        numero: "43",
        nombre: "Canino inferior derecho",
        tipo: "Canino",
        funcion: "Ayuda a desgarrar los alimentos.",
        dato: "Es un diente puntiagudo."
    },

    {
        numero: "44",
        nombre: "Primer premolar inferior derecho",
        tipo: "Premolar",
        funcion: "Ayuda a aplastar los alimentos.",
        dato: "Se encuentra después del canino."
    },

    {
        numero: "45",
        nombre: "Segundo premolar inferior derecho",
        tipo: "Premolar",
        funcion: "Ayuda a triturar los alimentos.",
        dato: "Está delante del primer molar."
    },

    {
        numero: "46",
        nombre: "Primer molar inferior derecho",
        tipo: "Molar",
        funcion: "Tritura y muele los alimentos.",
        dato: "Es uno de los principales dientes utilizados durante la masticación."
    },

    {
        numero: "47",
        nombre: "Segundo molar inferior derecho",
        tipo: "Molar",
        funcion: "Ayuda a triturar los alimentos.",
        dato: "Está detrás del primer molar."
    },

    {
        numero: "48",
        nombre: "Tercer molar inferior derecho",
        tipo: "Molar",
        funcion: "Puede ayudar a triturar los alimentos.",
        dato: "Es conocido como muela del juicio."
    }

];


// ==========================================
// CREAR DIENTES EN LA BOCA
// ==========================================

const superiores =
    document.getElementById("dientes-superiores");

const inferiores =
    document.getElementById("dientes-inferiores");


// Primeros 16 = superiores

for (let i = 0; i < 16; i++) {

    crearDiente(
        dientes[i],
        superiores
    );

}


// Últimos 16 = inferiores

for (let i = 16; i < 32; i++) {

    crearDiente(
        dientes[i],
        inferiores
    );

}


// ==========================================
// FUNCIÓN PARA CREAR CADA DIENTE
// ==========================================

function crearDiente(diente, contenedor) {

    const boton =
        document.createElement("button");

    boton.classList.add("diente");

    boton.innerHTML = `
        🦷
        <span>${diente.numero}</span>
    `;


    boton.addEventListener("click", function() {

        mostrarInformacion(
            diente,
            boton
        );

    });


    contenedor.appendChild(boton);

}


// ==========================================
// MOSTRAR INFORMACIÓN
// ==========================================

function mostrarInformacion(diente, boton) {

    // Quitar selección anterior

    document
        .querySelectorAll(".diente")
        .forEach(d => {

            d.classList.remove(
                "seleccionado"
            );

        });


    // Seleccionar el actual

    boton.classList.add(
        "seleccionado"
    );


    // Cambiar información

    document.getElementById(
        "nombreDiente"
    ).textContent =
        diente.nombre;


    document.getElementById(
        "numeroDiente"
    ).textContent =
        "Número dental: " + diente.numero;


    document.getElementById(
        "tipoDiente"
    ).textContent =
        "Tipo: " + diente.tipo;


    document.getElementById(
        "funcionDiente"
    ).textContent =
        "⚙️ Función: " + diente.funcion;


    document.getElementById(
        "datoDiente"
    ).textContent =
        "💡 " + diente.dato;


    // Llevar al usuario hacia la información

    document.getElementById(
        "informacion"
    ).scrollIntoView({
        behavior: "smooth"
    });

}
// ==========================================
// VARIABLES DEL QUIZ
// ==========================================

let preguntas = [];

let preguntaActual = 0;

let puntos = 0;

let vidas = 3;


// ==========================================
// CARGAR QUIZ.JSON
// ==========================================

fetch("quiz.json")
    .then(respuesta => respuesta.json())
    .then(datos => {

        preguntas = datos.quiz;

        console.log("Quiz cargado correctamente");

    })
    .catch(error => {

        console.error(
            "Error al cargar quiz.json:",
            error
        );

    });


// ==========================================
// COMENZAR QUIZ
// ==========================================

function comenzarQuiz() {

    if (preguntas.length === 0) {

        alert(
            "El quiz todavía no se ha cargado."
        );

        return;
    }


    preguntaActual = 0;

    puntos = 0;

    vidas = 3;


    mostrarPregunta();

}


// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    const pregunta =
        preguntas[preguntaActual];


    console.log(
        "Pregunta:",
        pregunta.pregunta
    );


    // Aquí puedes conectar
    // la pregunta con tu HTML
}


// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

function comprobarRespuesta(opcion) {

    const pregunta =
        preguntas[preguntaActual];


    if (
        opcion ===
        pregunta.respuestaCorrecta
    ) {

        puntos += 100;

        alert(
            "✅ ¡Correcto!\n\n" +
            pregunta.explicacion
        );

    }

    else {

        vidas--;

        alert(
            "❌ Incorrecto.\n\n" +
            pregunta.explicacion
        );

    }


    preguntaActual++;


    if (
        preguntaActual >=
        preguntas.length
    ) {

        finalizarQuiz();

    }

    else if (vidas <= 0) {

        finalizarQuiz();

    }

    else {

        mostrarPregunta();

    }

}


// ==========================================
// FINAL DEL QUIZ
// ==========================================

function finalizarQuiz() {

    alert(
        "🏆 QUIZ TERMINADO\n\n" +
        "Puntos: " + puntos
    );

}