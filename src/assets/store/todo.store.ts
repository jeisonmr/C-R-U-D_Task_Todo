import { Todo } from '@/assets/scripts/models/todo.models.ts';

const Filters = {
	All: 'all',
	Complete: 'Completed',
	Pending: 'Pending'
}

const state = {
	todos: [
		new Todo('Gema del Alma'),
		new Todo('Gema del Poder'),
		new Todo('Gema de la Realidad'),
		new Todo('Gema de la Mente'),
		new Todo('Gema del Tiempo'),
		new Todo('Gema del Espacio'),
	],
	filters: Filters.All
}


const initStore = () => {
	console.log(state);
	console.log('InitStore')
}

/**
 * 
 * @param filter 
 * @returns 
 */
const getTodos = (filter: string = Filters.All) => {
	switch (filter) {
		case Filters.All:
			return [...state.todos];
		case Filters.Complete:
			return state.todos.filter(todo => todo.done);
		case Filters.Pending:
			return state.todos.filter(todo => !todo.done);
		default:
			throw new Error(`Option ${filter} is not valid`);
	}
}

/**
 * 
 * @param todo 
 */
const addTodos = (description: string): void => {

	if (!description) {
		throw new Error("Ingrese una tarea");
	} else {
		state.todos.push(new Todo(description));
	}
}

/**
 * 
 * @param todoId 
 */
const deleteTodo = (todoId: string): void => {
	state.todos = state.todos.filter(todo => todo.id !== todoId);
}

/**
 * 
 */
const deleteCompleteTask = (): void => {
	state.todos = state.todos.filter(todo => todo.done);
}

const getCurrentFilter = (): string => {
	throw new Error('not implemented');
}

/**
 * 
 */
const loadStore = (): void => {
	throw new Error('not implemented');
}

/**
 * 
 * @param newFilter 
 */
const setFilter = (newFilter: string): void => {
	throw new Error('not implemented');
}

/**
 * 
 * @param todoId 
 */
const toggleTodo = (todoId: string): void => {
	const todoState = state.todos.find(todo => todo.id === todoId);
	if(!todoState) return;
	todoState.done = !todoState.done;
}

export default {
	initStore,
	deleteTodo,
	deleteCompleteTask,
	getCurrentFilter,
	loadStore,
	setFilter,
	toggleTodo,
	getTodos,
	addTodos
}