import { saveStateLocalStorage } from "../store/todo.store";

let element = '';

export const renderItem = (elementID: string, todos:any[] = []): void => {

	todos.forEach(todo => {
		const { done, id, title } = todo;
	
		element += `
		<li class="${done && 'completed'}" data-id="${id}" >
			<div class="view" >
				<input class="toggle" type = "checkbox" ${done && 'checked'} >
				<label>${title}</label>
				<button class="destroy" ></button>
			</div>
			<input class="edit" value = "Editar tarea" >
		</li>
		`
	})
	document.querySelector(elementID).innerHTML = element;
	element = '';
}
