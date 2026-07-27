import { Todo } from "../models/todo.models";


export const state = {
    todo: [
       (new Todo("Comprar víveres")),
       (new Todo("Responder correos")),
       (new Todo("Hacer ejercicio")),
       (new Todo("Leer un capítulo de un libro")),
       (new Todo("Preparar la presentación")),
       (new Todo("Llamar al cliente")),
       (new Todo("Actualizar la documentación")),
       (new Todo("Revisar el presupuesto")),
       (new Todo("Limpiar el escritorio")),
       (new Todo("Programar reunión del equipo")),
    ],
    filter: {
        All: "All",
        Pending: "Pending",
        Completed: "Completed",
    },
    countPending: "0"
}



export const initStore = ():void =>{
    loadStore();
    console.log(state.todo);
}

export const loadStore = () => {
    if(!localStorage.getItem('Todos')) return
     state.todo = getStateLocalStorage();
};

export const getTodos = (flt: string = state.filter.All):Todo[] =>{
    switch (flt) {
        case state.filter.All:
            return [...state.todo];
    
        case state.filter.Completed:
            return state.todo.filter(todo => todo.done);
    
        case state.filter.Pending:
            return state.todo.filter(todo => !todo.done);
    
        default:
            return [...state.todo];
    }
}

export const saveStateLocalStorage = (listTodos:Todo[]):void => {
    const todos = JSON.stringify(listTodos);
    localStorage.setItem('Todos', todos);
}

export const getStateLocalStorage = ():Todo[] => {
    const todos = JSON.parse(localStorage.getItem('Todos') || '[]');
    return todos.map(todo => {
        const newTodo = new Todo(todo.title, todo.done);
        newTodo.id = todo.id;
        return newTodo;
    });
}

export const addNewTodo = (title:string):void =>{
    if (!title) return;
    state.todo.push(new Todo(title));
    saveStateLocalStorage(state.todo);
}

export const deleteTodo = (elementID:string):void =>{
    if(!elementID) return;
    state.todo = state.todo.filter(todo => todo.id !== elementID);
    saveStateLocalStorage(state.todo);
}

export const toggleTodo = (elementID?:string):void => {
    state.todo = state.todo.map(todo =>
        todo.id === elementID
            ? { ...todo, done: !todo.done }
            : todo
    );
    saveStateLocalStorage(state.todo);
}

export const deleteAllCompletedTodo = () => {
    state.todo = state.todo.filter(todo => !todo.done)
    saveStateLocalStorage(state.todo);
}

export const setFilter = (typeFilter) => {
    return getTodos(typeFilter);
}


export const updatePendingTodo = () => {
    const pendingTodos = state.todo.filter(todo => !todo.done);
    state.countPending = pendingTodos.length.toString()
}