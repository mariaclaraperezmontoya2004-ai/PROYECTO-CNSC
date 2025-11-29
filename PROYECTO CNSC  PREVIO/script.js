const questions = [
    {
        question: "1. Usted es un servidor público de atención al ciudadano y una persona mayor se acerca visiblemente molesta y confundida, manifestando que no entiende un trámite que ha intentado realizar varias veces. ¿Cuál es la acción más adecuada que debe tomar para manejar la situación de manera efectiva?",
        options: {
            a: " Indicarle que debe esperar su turno nuevamente y leer la guía de trámites para entender el proceso.",
            b: "Escuchar activamente su queja, ofrecerle un asiento y explicarle el proceso de forma clara y con un lenguaje sencillo, verificando su comprensión.",
            c: "Llamar al supervisor de inmediato para que sea él quien se encargue de la situación, ya que el usuario está alterado.",
            d: "Pedirle que regrese otro día con un acompañante que le pueda ayudar a entender mejor la información."
        },
        correctAnswer: "b"
    },
    {
        question: "2. En una entidad pública se debe realizar un proceso de selección para un cargo de carrera administrativa. Según la normativa colombiana (Ley 909 de 2004 y decretos reglamentarios), ¿qué entidad es la responsable de administrar y vigilar las carreras administrativas, excepto las que tengan regulación especial?",
        options: {
            a: "El Departamento Administrativo de la Función Pública (DAFP)",
            b: "La Escuela Superior de Administración Pública (ESAP)",
            c: "La Comisión Nacional del Servicio Civil (CNSC)",
            d: "El Ministerio del Trabajo"
        },
        correctAnswer: "c"
    },
    {
        question: "3. Un memorando interno establece que ´todo el personal debe reportar sus actividades semanales antes del viernes a las 5:00 p.m., salvo que exista una justificación de fuerza mayor.´ De acuerdo con el memorando, ¿cuál de las siguientes afirmaciones es incorrecta?",
        options: {
            a: "El reporte de actividades semanales es obligatorio para todo el personal.",
            b: "Se pueden aceptar reportes después del viernes a las 5:00 p.m. si hay fuerza mayor.",
            c: "La justificación de fuerza mayor exime de la obligatoriedad del reporte.",
            d: "Sin una justificación válida, un reporte entregado el sábado se consideraría extemporáneo"
        },
        correctAnswer: "c"
    },
    {
        question: "4. Su equipo de trabajo tiene una fecha límite ajustada para entregar un proyecto importante. Uno de sus compañeros clave sufre un percance personal y no puede contribuir durante dos días cruciales. ¿Cuál es la mejor manera de proceder para asegurar el cumplimiento del objetivo?",
        options: {
            a: "Asumir la carga de trabajo del compañero y trabajar horas extra para completarlo solo.",
            b: "Informar al supervisor que el proyecto se retrasará debido a la ausencia del compañero.",
            c: "Reunirse con el resto del equipo, redistribuir las tareas del compañero ausente de manera equitativa y ofrecer apoyo para cumplir la fecha límite. ",
            d: "Esperar a que el compañero regrese y presionarlo para que se ponga al día rápidamente."
        },
        correctAnswer: "c"
    },
    {
        question: "5. Un contratista que ha trabajado anteriormente con su entidad le ofrece una costosa canasta de regalo en Navidad como muestra de ´agradecimiento´ por la buena relación laboral del año. La entidad no tiene una política explícita sobre regalos de bajo valor, pero la Ley 1952 de 2019 (Código General Disciplinario) prohíbe aceptar dádivas.¿Cuál es la acción más apropiada según los principios de la función pública y la ética?",
        options: {
            a: "Aceptar la canasta, ya que es un regalo de Navidad y no un soborno directo.",
            b: "Devolver la canasta de regalo de manera cortés, explicando que, como servidor público, tiene prohibido aceptar este tipo de obsequios, sin importar su valor.",
            c: "Aceptar la canasta pero donarla inmediatamente a una caridad para evitar conflictos de interés. ",
            d: "Consultar con el supervisor si la entidad tiene un lugar donde registrar y almacenar dichos obsequios."
        },
        correctAnswer: "b"
    },
    {
        question: "6. Un ciudadano solicita, a través de un derecho de petición, acceso a documentos internos y preliminares de un proceso de contratación que aún no ha finalizado y cuya información podría comprometer la estrategia de la entidad en una negociación. ¿Cómo debe proceder la entidad con la solicitud del ciudadano, de acuerdo con la Ley de Transparencia y del Derecho de Acceso a la Información Pública (Ley 1712 de 2014)?",
        options: {
            a: "Negar el acceso a la información por completo, argumentando que es información interna y confidencial.",
            b: "Proporcionar toda la información de inmediato, ya que toda la información pública es accesible por defecto.",
            c: "Estudiar la solicitud y, si la información solicitada califica como reservada o clasificada según la ley, negarla mediante acto motivado, indicando los recursos legales procedentes. ",
            d: "Entregar solo una versión resumida de los documentos, omitiendo detalles cruciales."
        },
        correctAnswer: "c"
    },
    {
        question: "7. Usted es el líder de un área y observa un conflicto creciente entre dos miembros del equipo sobre la asignación de recursos y la prioridad de tareas. Esto está afectando el rendimiento general. ¿Cuál es la mejor estrategia para resolver la situación y restaurar la productividad?",
        options: {
            a: "Ignorar el conflicto y esperar que se resuelva solo, ya que los adultos deben manejar sus propios problemas.",
            b: "Tomar una decisión unilateral e imponerla a ambos miembros del equipo para poner fin a la disputa rápidamente.",
            c: "Programar una reunión de mediación con ambos empleados, escuchar a cada parte individualmente, fomentar el diálogo constructivo y buscar un consenso o solución mutuamente aceptable.",
            d: "Derivar el conflicto a recursos humanos."
        },
        correctAnswer: "c"
    },
    {
        question: "8. Se le asigna la tarea de organizar un evento institucional importante. Tiene un presupuesto limitado, una fecha límite de tres semanas y múltiples tareas que coordinar (logística, invitados, contenido, etc.). ¿Cuál es el primer paso más lógico y eficiente que debe tomar para asegurar el éxito del evento?",
        options: {
            a: "Enviar las invitaciones a los asistentes de inmediato para asegurar su asistencia.",
            b: "Elaborar un cronograma detallado de actividades (plan de trabajo), asignar responsables para cada tarea y establecer puntos de control y seguimiento.",
            c: "Reunirse con todos los posibles proveedores para negociar los mejores precios posibles para los servicios requeridos.",
            d: "Esperar una semana para ver si surgen imprevistos antes de empezar la planificación detallada."
        },
        correctAnswer: "b"
    },
    {
        question: "9. Usted está tramitando una solicitud y se da cuenta de que el peticionario no ha adjuntado uno de los documentos esenciales requeridos por la norma para dar inicio formal al trámite. El peticionario insiste verbalmente en que necesita una respuesta rápida. ¿Cómo debe proceder de acuerdo con el debido proceso administrativo colombiano (Ley 1437 de 2011 - CPACA)?",
        options: {
            a: "Iniciar el trámite de todos modos, priorizando la necesidad del ciudadano y solicitando el documento faltante más tarde.",
            b: "Rechazar la solicitud de plano por estar incompleta.",
            c: "Requerir al peticionario, por escrito y por una sola vez, para que complete los requisitos faltantes en el término legal (generalmente 10 días), indicándole que si no lo hace se entenderá por desistida su solicitud. ",
            d: " Llamar al ciudadano por teléfono y pedirle que traiga el documento faltante al día siguiente."
        },
        correctAnswer: "c"
    },
    {
        question: "10. Al inicio de su jornada laboral, recibe tres comunicaciones urgentes: (1) Un correo del jefe solicitando un informe estadístico para el mediodía de hoy (plazo: 3 horas). (2) Una llamada de un ciudadano reportando una emergencia que requiere atención inmediata de su área. (3) Un recordatorio de una reunión programada para dentro de dos horas que requiere preparación previa. ¿En qué orden debe priorizar estas tareas para cumplir con sus responsabilidades de manera efectiva como servidor público?",
        options: {
            a: "Preparar la reunión, luego el informe del jefe, y finalmente atender la llamada del ciudadano.",
            b: "Atender la emergencia del ciudadano de inmediato, luego preparar el informe del jefe y, si queda tiempo, asistir a la reunión o excusarse. ",
            c: "Realizar el informe del jefe primero porque es la autoridad superior quien lo solicita.",
            d: "Asistir a la reunión programada, ya que la planeación es clave, y luego encargarse del resto de tareas."
        },
        correctAnswer: "b"
    },

    
];
//area donde se muestran las preguntas del cuestionario
const questionContainer = document.getElementById('question-container');
//area donde se muestra el mensaje final de los resultados
const resultsContainer = document.getElementById('results-container');
//el boton que el usuario presionara para finalizar el cuestionario
const submitBtn = document.getElementById('submit-btn');

//

function buildQuiz() {
    // Para cada pregunta...
    questions.forEach((currentQuestion, questionNumber) => {
        const output = [];//guarda las opciones html
        // Para cada opción disponible...a,b,c,d añade una opcion de radio (seleccion)
        for (letter in currentQuestion.options) {
            //utiliza el boton para que el usuario solo pueda elegir una respuesta por pregunta
            output.push(
                `<label>
                    <input type="radio" name="question${questionNumber}" value="${letter}">
                    ${letter} : ${currentQuestion.options[letter]}
                </label>`
            );
        }
        // Añadir pregunta completa y opciones al HTML
        questionContainer.innerHTML += `
            <div class="question">
                <p>${currentQuestion.question}</p>
                <div class="options">${output.join('')}</div>
            </div>
        `;
    });
}
//EVALUA Y MUESTRA RESULTADOS
function showResults() {
    const answerContainers = questionContainer.querySelectorAll('.options');
    let numCorrect = 0;//Contenedor de las respuestas correctas

//Este código recorre todas las preguntas de un cuestionario, busca cuál respuesta seleccionó 
// el usuario para cada pregunta y la guarda
// .currentQuestion = la pregunta actual. questionNumber = el número de la pregunta (a,b,c…).
    questions.forEach((currentQuestion, questionNumber) => {
        const answerContainer = answerContainers[questionNumber];
        // Encontrar la opción seleccionada
        const selector = `input[name=question${questionNumber}]:checked`;
        const userAnswer = (answerContainer.querySelector(selector) || {}).value;

        // Si la respuesta es correcta
        if (userAnswer === currentQuestion.correctAnswer) {
            numCorrect++;
            // El texto se pone en color verde 
            answerContainers[questionNumber].style.color = 'green';
        } else {
            // Si la respuesta es incorrecta El texto se pone en rojo
            answerContainers[questionNumber].style.color = 'red';
        }
    });

    // Mostrar el total de respuestas correctas
    resultsContainer.innerHTML = `Obtuviste ${numCorrect} respuestas correctas de un total de ${questions.length}.`;
}

// Cargar el quiz al iniciar
buildQuiz();

// Al hacer clic en el botón, mostrar resultados
submitBtn.addEventListener('click', showResults);//configura el boton de enviar para que muestre la funcion showresults
