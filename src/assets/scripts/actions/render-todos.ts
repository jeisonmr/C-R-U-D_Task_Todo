/**
 * 
 * @param elementId 
 * @param todos 
 */
export const renderTodos = (elementId: string, todos: any[] = []): any => {
    console.table(todos);

    const element = document.querySelector(elementId);

    todos.forEach(todo => {
        element.innerHTML += (`
            <li class="" data-id="${todo.id}">
                <div class="view">
                    <input class="toggle" type="checkbox" checked>
                    <label>${todo.description}</label>
                    <button class="destroy"></button>
                </div>
                <input class="edit" value="Create a TodoMVC template">
            </li>
        `);
    })
}