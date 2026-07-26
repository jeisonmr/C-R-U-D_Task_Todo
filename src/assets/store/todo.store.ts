import { Todo } from "../models/todo.models";


export const state = {
    todo: [
       (new Todo("Comprar víveres")),
       (new Todo("Responder correos")),
       (new Todo("Hacer ejercicio")),
    //    (new Todo("Leer un capítulo de un libro")),
    //    (new Todo("Preparar la presentación")),
    //    (new Todo("Llamar al cliente")),
    //    (new Todo("Actualizar la documentación")),
    //    (new Todo("Revisar el presupuesto")),
    //    (new Todo("Limpiar el escritorio")),
    //    (new Todo("Programar reunión del equipo")),
    //    (new Todo("Estudiar Vite")),
    //    (new Todo("Corregir errores del proyecto")),
    //    (new Todo("Subir cambios a Git")),
    //    (new Todo("Realizar copia de seguridad")),
    //    (new Todo("Planificar la próxima semana")),
    //    (new Todo("Pagar facturas")),
    //    (new Todo("Organizar archivos")),
    //    (new Todo("Preparar el almuerzo")),
    //    (new Todo("Investigar nuevas tecnologías")),
    //    (new Todo("Finalizar informe")),
    ],
    filter: {
        All: "All",
        Pending: "Pending",
        Completed: "Completed",
    }
}

export const initStore = () =>{
    return [...state.todo]
}

export const loadStore = () =>{
    return [...state.todo]
}

export const addNewTodo = (title:string):void =>{
    if (!title) return;
    state.todo.push(new Todo(title));
}
