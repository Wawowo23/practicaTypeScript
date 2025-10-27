import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import './peticiones.ts'
import './peticiones.ts'
import './peticiones.ts'
import { getPreguntas } from './peticiones.ts'
import type { Pregunta } from './pregunta_model.ts'

console.log('hola');




export async function pintaAllPreguntas() {

    const boton = document.getElementById('boton-lista')
    const selectCategoria = document.getElementById('select-categoria') as HTMLSelectElement
    const selectDificultad = document.getElementById('select-dificultad') as HTMLSelectElement
    const inputCantidad = document.getElementById('cantidad-preguntas') as HTMLInputElement
    

    boton?.addEventListener("click", async () => {
        console.log('hola');
        
        let cantidadPreguntas : number = Number(inputCantidad?.value)
        let categoria : number = Number(selectCategoria?.value)
        let dificultad : string = selectDificultad?.value
        const preguntas = await getPreguntas(cantidadPreguntas,categoria,dificultad);
        console.log(preguntas);
        if (preguntas == null) {
            const alert = document.createElement('alert')
            alert.innerHTML = '<div class="alert alert-danger" role="alert">ERROR: Ha habido un problema al pedir las preguntas</div>'
            document.body.appendChild(alert)
        } else {
            pintaListaPreguntas(preguntas)
        }
});
     
}

function pintaListaPreguntas(preguntas : Array<Pregunta>) {
    document.body.innerHTML = ''

    const containerPreguntas = document.createElement('div')

    preguntas.forEach((pregunta) => {
        const divPregunta = document.createElement('div')
        pintaPregunta(divPregunta,pregunta)
        const respuestaCorrecta = document.createElement('alert')
        respuestaCorrecta.innerHTML = `<div class="alert alert-success" role="alert">La respuesta correcta es: ${pregunta.correct_answer}</div>`
        divPregunta.appendChild(respuestaCorrecta)
        containerPreguntas.appendChild(divPregunta)

    })
    const botonInicio = document.createElement('button')
    botonInicio.id = 'boton-inicio'
    botonInicio.textContent = 'Volver al Inicio'
    botonInicio.addEventListener('click',() => {window.location.reload()})
    containerPreguntas.appendChild(botonInicio)

    document.body.appendChild(containerPreguntas)

}


function pintaPregunta (div : HTMLDivElement,pregunta : Pregunta) {

    let todasLasRespuestas : Array<string> = []
    pregunta.incorrect_answers.forEach((respuesta) => {
        todasLasRespuestas.push(respuesta)
    })
    todasLasRespuestas.push(pregunta.correct_answer)

    const respuestasHtml = todasLasRespuestas.map(respuesta => {
        return `
            <button 
                class="respuesta-opcion" 
                data-respuesta="${respuesta}"
            >
                ${respuesta}
            </button>
        `;
    }).join('');

    const preguntaHtml = `
        <div class="pregunta-container">
            <div class="pregunta-header">
                <span class="pregunta-categoria">
                    Categoría: <span id="categoria-nombre">${pregunta.category}</span>
                </span>
                <span class="pregunta-dificultad">
                    Dificultad: 
                    <span class="dificultad-nivel nivel-${pregunta.difficulty}">
                        ${pregunta.difficulty}
                    </span>
                </span>
            </div>

            <h2 class="pregunta-titulo">
                ${pregunta.question}
            </h2>

            <div id="container-respuestas" class="respuestas-container">
                ${respuestasHtml}
            </div>
        </div>
    `;

    // 4. Inyectar el HTML generado en el div contenedor
    div.innerHTML = preguntaHtml;
    
}

pintaAllPreguntas()

async function comienzaJuego() {
    const boton = document.getElementById('boton-juego')
    const selectCategoria = document.getElementById('select-categoria') as HTMLSelectElement
    const selectDificultad = document.getElementById('select-dificultad') as HTMLSelectElement
    const inputCantidad = document.getElementById('cantidad-preguntas') as HTMLInputElement
    

    boton?.addEventListener("click", async () => {
        let cantidadPreguntas : number = Number(inputCantidad?.value)
        let categoria : number = Number(selectCategoria?.value)
        let dificultad : string = selectDificultad?.value
        const preguntas = await getPreguntas(cantidadPreguntas,categoria,dificultad);
        console.log(preguntas);
        if (preguntas == null) {
            const alert = document.createElement('alert')
            alert.innerHTML = '<div class="alert alert-danger" role="alert">ERROR: Ha habido un problema al pedir las preguntas</div>'
            document.body.appendChild(alert)
        } else {
            pintaJuego(preguntas)
        }
})
}


function pintaJuego(preguntas : Array<Pregunta>) {
    document.body.innerHTML = ''

    const containerPreguntas = document.createElement('div')
    containerPreguntas.id = 'container-preguntas-juego';

    let totalPreguntas = 0
    let preguntasCorrectas = 0
    preguntas.forEach((pregunta) => {
        const divPregunta = document.createElement('div')
        pintaPregunta(divPregunta,pregunta)
        //containerPreguntas.appendChild(divPregunta)
        const botonesRespuestas = divPregunta.querySelectorAll('.respuesta-opcion')
        botonesRespuestas.forEach((boton) => {
            const btn = boton as HTMLButtonElement
            btn.addEventListener('click',() => { 
                if (compruebaRespuesta(divPregunta,btn,pregunta))
                preguntasCorrectas++ })
        })


        

        totalPreguntas++
        containerPreguntas.appendChild(divPregunta)
    })
    document.body.appendChild(containerPreguntas)
    const botonInicio = document.createElement('button')
    botonInicio.textContent = 'Siguiente'
    botonInicio.addEventListener('click',() => {
        document.body.innerHTML = ''
        let superado : boolean = ((totalPreguntas - preguntasCorrectas) < totalPreguntas / 2)
        console.log(totalPreguntas);
        console.log(preguntasCorrectas);
        
        console.log(superado);
        const alert = document.createElement('alert')
        if (superado) {
            alert.innerHTML = `<div class="alert alert-success" role="alert">¡ENHORABUENA Has superado el trivia. ${preguntasCorrectas} respuestas correctas de ${totalPreguntas}!</div>`
        } else {
            alert.innerHTML = `<div class="alert alert-danger" role="alert">¡Que pena no has superado el trivia. ${preguntasCorrectas} respuestas correctas de ${totalPreguntas}!</div>`
        }
        document.body.appendChild(alert)
        
    })
    containerPreguntas.appendChild(botonInicio)

    document.body.appendChild(containerPreguntas)
}

function compruebaRespuesta(divPregunta: HTMLDivElement,boton : HTMLButtonElement, pregunta : Pregunta) {
    const container = boton.closest('.pregunta-container');
    if (!container) return false; 

    const todosLosBotones = container.querySelectorAll('.respuesta-opcion') as NodeListOf<HTMLButtonElement>;

    
    todosLosBotones.forEach(btn => {
        btn.disabled = true;
    });


    const alert = document.createElement('alert')
    let respuestaEscogida : string = boton.textContent.trim()
    console.log(respuestaEscogida);
    console.log(pregunta.correct_answer);
    
    
    if (respuestaEscogida == pregunta.correct_answer) {
        alert.innerHTML = `<div class="alert alert-success" role="alert">Respuesta Correcta</div>`
        divPregunta.appendChild(alert)
        return true
    } else {
         alert.innerHTML = `<div class="alert alert-danger" role="alert">RESPUESTA INCORRECTA: La respuesta correcta es ${pregunta.correct_answer}</div>`
        divPregunta.appendChild(alert)
        return false
        }

    
}

comienzaJuego()