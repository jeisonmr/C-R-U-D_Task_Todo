export const renderCountPendingTodo = (elementID:string, count:string):void => {
  const element = document.querySelector(elementID);
  element.innerHTML = `<strong id="pending-count">${count}</strong> pendiente(s)`; 
}