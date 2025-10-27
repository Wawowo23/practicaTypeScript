import './pregunta_model'
import type { Pregunta } from './pregunta_model';

const baseURL : String = 'https://opentdb.com/api.php?'

export async function getPreguntas(num : number,categoria : number, dificultad : string) {

    let endpoint : string = `${baseURL}amount=${num}`
    if (categoria != -1)
        endpoint += `&category=${categoria}`
    if (dificultad != 'any')
        endpoint += `&difficulty=${dificultad}`

    const mapaPreguntas = await fetch(`${endpoint}`).then((response) => {
        if (!response.ok)
            throw new Error(`Error: ${response.status}`)
        console.log(response);
        
        return  response.json()
    }).then((data) => {
        
        return data
    }).catch((error) => {
        console.log((error))
        return null
    
    })

    if (mapaPreguntas == null) return null

    const preguntas : Array<Pregunta> = mapaPreguntas.results
    
    
    return preguntas
}