import templateHtml from '@/assets/components/template/todo-template.html?raw';
import { addNewTodo, initStore, renderTemplate, state } from '@/assets/index';
import { renderItem } from '@/assets/actions/render-item';

interface refecenceElementProps {
    templateID: string;
    todoList: string;
    inputTodo: string;
}

const referenceElement: refecenceElementProps = {
    templateID: '#App',
    todoList: '.todo-list',
    inputTodo: '.new-todo',
}


const renderTemplateApp = () => {

    (() => {
        renderTemplate(referenceElement.templateID, templateHtml);
        renderItem(referenceElement.todoList, state.todo);
        console.log(initStore());
    })();
}
renderTemplateApp();

// Referencias ToDo App

const inputTarget = document.querySelector(referenceElement.inputTodo);

inputTarget.addEventListener('keyup', (event: KeyboardEvent) => {
    if (event.key !== 'Enter') return
    if((inputTarget as HTMLInputElement).value.trim().length === 0) return

    addNewTodo((inputTarget as HTMLInputElement).value);    
    (inputTarget as HTMLInputElement).value = '';
    renderItem(referenceElement.todoList, state.todo);
});