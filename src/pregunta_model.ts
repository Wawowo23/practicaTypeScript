// To parse this data:
//
//   import { Convert, Preguntas } from "./file";
//
//   const preguntas = Convert.toPreguntas(json);
//
// These functions will throw an error if the JSON doesn't
// match the expected interface, even if the JSON is valid.



export interface Pregunta {
    type:              string;
    difficulty:        string;
    category:          string;
    question:          string;
    correct_answer:    string;
    incorrect_answers: string[],
    
}



