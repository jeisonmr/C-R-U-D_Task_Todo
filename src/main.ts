import templateHtml from '@/assets/components/template/todo-template.html?raw';
import {
    addNewTodo, 
    deleteAllCompletedTodo, 
    deleteTodo,  
    initStore,  
    renderTemplate, 
    setFilter, 
    state, 
    toggleTodo,
    updatePendingTodo} from '@/assets/index';
import { renderItem } from '@/assets/actions/render-item';
import { renderCountPendingTodo } from './assets/actions/render-count';

interface refecenceElementProps {
    templateID: string;
    todoList: string;
    inputTodo: string;
    destroyBtn: string;
    cntFilters: string;
    clearCompleted: string;
    countTodo: string;
}

const referenceElement: refecenceElementProps = {
    templateID: '#App',
    todoList: '.todo-list',
    inputTodo: '.new-todo',
    destroyBtn: '.destroy',
    cntFilters: '.filters',
    clearCompleted: '.clear-completed',
    countTodo: '.todo-count',
}


const renderTemplateApp = () => {

    (() => {
        renderTemplate(referenceElement.templateID, templateHtml);
        initStore();
        renderItem(referenceElement.todoList, state.todo);
        renderCountPendingTodo(referenceElement.countTodo, state.todo.length.toString())
    })();
}
renderTemplateApp();

// Referencias ToDo App
const inputTarget = document.querySelector(referenceElement.inputTodo);
const todoList = document.querySelector(referenceElement.todoList);
const btnDeleteCompletedAll = document.querySelector(referenceElement.clearCompleted)
const cntFilters = document.querySelector(referenceElement.cntFilters);

// Agregar nuevo Todo
inputTarget.addEventListener('keyup', (event: KeyboardEvent) => {
    if (event.key !== 'Enter') return
    if((inputTarget as HTMLInputElement).value.trim().length === 0) return

    addNewTodo((inputTarget as HTMLInputElement).value);    
    (inputTarget as HTMLInputElement).value = '';
    updatePendingTodo();
    renderCountPendingTodo(referenceElement.countTodo, state.countPending)
    renderItem(referenceElement.todoList, state.todo);
});

// Eliminar Todo
todoList.addEventListener('click', (event) =>{
    const itemElement = event.target as HTMLElement;
    if(!itemElement.matches(referenceElement.destroyBtn)) return;
    const elementID = itemElement?.closest('li')?.getAttribute('data-id');
    deleteTodo(elementID);
    renderItem(referenceElement.todoList, state.todo);
})


// Toggle Todo
    todoList.addEventListener('click', (event) =>{
        const itemTodo = event.target as HTMLElement;
        const elementID = itemTodo.closest('li')?.getAttribute('data-id');
        toggleTodo(elementID);
        updatePendingTodo();
        renderCountPendingTodo(referenceElement.countTodo, state.countPending)
        renderItem(referenceElement.todoList, state.todo);
        console.log(JSON.stringify(state.todo))
    })


// Eliminar Todo's completados
    btnDeleteCompletedAll.addEventListener('click', () =>{
        deleteAllCompletedTodo();
        renderItem(referenceElement.todoList, state.todo);
    })


// Mostrar los Todo's pendientes
    cntFilters.addEventListener('click', (event) =>{
        const ancor = event.target as HTMLElement;
        const btnFilter = ancor?.closest('a')?.getAttribute('href').replace("#/", "");
        const filterdTodos = setFilter(btnFilter);
        renderItem(referenceElement.todoList, filterdTodos);
    })