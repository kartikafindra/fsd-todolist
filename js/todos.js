import { getTodos, getFilterDateISO } from "./state.js";
import { setTodos } from "./state.js";
import { saveTodos } from "./storage.js";
import { escapeHTML, formatIDDateLongFromISO, isOverdue } from "./helpers.js";

function priorityBadge(todo) {
  const icon =
    todo.priority === "high"
      ? "arrow-up"
      : todo.priority === "low"
        ? "arrow-down"
        : "minus";

  const color =
    todo.priority === "high"
      ? "border-red-300 text-red-600"
      : todo.priority === "low"
        ? "border-green-300 text-green-600"
        : "border-yellow-300 text-yellow-600";

  return `
    <span class="px-2 py-1 rounded-lg border text-xs font-bold flex items-center gap-1 ${color}">
      <i data-lucide="${icon}" class="w-3 h-3"></i>
      ${todo.priority}
    </span>
  `;
}

function todoCard(todo) {
  return `
    <div class="border rounded-xl p-4 bg-white shadow-sm">
      <div class="flex gap-3">
        <input
          type="checkbox"
          ${todo.done ? "checked" : ""}
          onclick="window.toggleTodo(${todo.id})"
        />

        <div class="flex-1">
        <p class="font-semibold 
         ${todo.done ? "line-through text-gray-400" : "text-gray-800"}">
         ${escapeHTML(todo.text)}
        </p>

          <div class="flex flex-wrap gap-2 text-xs mt-2 text-gray-600">
            <span>
              ${formatIDDateLongFromISO(todo.dateISO)}
            </span>

            ${
              todo.deadlineISO
                ? `<span>Deadline: ${formatIDDateLongFromISO(
                    todo.deadlineISO,
                  )}</span>`
                : ""
            }

            ${priorityBadge(todo)}
          </div>
        </div>
    <button
  onclick="window.deleteTodo(${todo.id})"
  class="text-red-500 hover:text-red-700"
  title="Hapus tugas">
  <i data-lucide="trash-2" class="w-5 h-5"></i>
</button>

      </div>
    </div>
  `;
}

export function renderTodos() {
  const todos = getTodos();
  const filterDateISO = getFilterDateISO();

  const todoList = document.getElementById("todoList");
  const overdueList = document.getElementById("overdueList");
  const doneList = document.getElementById("doneList");
  const todoCount = document.getElementById("todoCount");
  const overdueCount = document.getElementById("overdueCount");
  const doneCount = document.getElementById("doneCount");
  const filterHint = document.getElementById("filterHint");

  if (!todoList || !overdueList || !doneList) {
    console.warn("List container tidak adaa");
    return;
  }

  const filtered = filterDateISO
    ? todos.filter((t) => t.dateISO === filterDateISO)
    : todos;

  const doneTodos = filtered.filter((t) => t.done);
  const overdueTodos = todos.filter((t) => !t.done && isOverdue(t));
  const activeTodos = filtered.filter((t) => !t.done && !isOverdue(t));

  // ToDocount
  if (todoCount) {
    todoCount.textContent = activeTodos.length;
    todoCount.classList.toggle("hidden", activeTodos.length === 0);
  }

  // Overduecount
  if (overdueCount) {
    overdueCount.textContent = overdueTodos.length;
    overdueCount.classList.toggle("hidden", overdueTodos.length === 0);
  }
  // Donecount
  if (doneCount) {
    doneCount.textContent = doneTodos.length;
    doneCount.classList.toggle("hidden", doneTodos.length === 0);
  }

  if (filterHint) {
    if (filterDateISO) {
      filterHint.textContent = `Menampilkan tugas untuk: ${formatIDDateLongFromISO(
        filterDateISO,
      )}`;
    } else {
      filterHint.textContent = "";
    }
  }

  todoList.innerHTML = activeTodos.length
    ? activeTodos.map(todoCard).join("")
    : `<p class="text-center text-gray-400">Belum ada task</p>`;

  overdueList.innerHTML = overdueTodos.length
    ? overdueTodos.map(todoCard).join("")
    : `<p class="text-center text-gray-400">Tidak ada overdue</p>`;

  doneList.innerHTML = doneTodos.length
    ? doneTodos.map(todoCard).join("")
    : `<p class="text-center text-gray-400">Belum ada yang selesai</p>`;

  lucide.createIcons();
}

export function toggleTodo(id) {
  const todos = getTodos();
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;

  todo.done = !todo.done;
  saveTodos(todos);
  renderTodos();
}

window.toggleTodo = toggleTodo;

export function deleteTodo(id) {
  const currentTodos = getTodos();
  const updated = currentTodos.filter((t) => t.id !== id);

  setTodos(updated);
  saveTodos(updated);
  renderTodos();
}

window.deleteTodo = deleteTodo;
