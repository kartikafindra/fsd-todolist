export let todos = [];
export let selectedPriority = null;
export let filterDateISO = "";

export function getTodos() {
  return todos;
}

export function getSelectedPriority() {
  return selectedPriority;
}

export function getFilterDateISO() {
  return filterDateISO;
}

export function setTodos(newTodos) {
  todos = newTodos;
}

export function setPriority(priority) {
  selectedPriority = priority;
}

export function resetPriority() {
  selectedPriority = null;
}

export function setFilterDate(iso) {
  filterDateISO = iso || "";
}
