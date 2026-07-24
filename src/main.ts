import todoStore from '@/assets/store/todo.store.ts';
import { renderTodos } from './assets/scripts/actions/render-todos';

export const elementsIDs = {
  todoList: '.todo-list'
}

todoStore.initStore();

fetch('src/assets/components/Blocks/tableTaskTodo.html')
.then(response => {
  if (!response.ok) {
      throw new Error('Error al cargar el archivo');
    }
    return response.text();
  })
  .then(html => {
    document.getElementById('App').innerHTML = html;
    renderTodos(elementsIDs.todoList, todoStore.getTodos());
  })
  .catch(error => {
    console.error(error);
  });