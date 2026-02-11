import {
  getTodos,
  setTodos,
  getSelectedPriority,
  setPriority,
  resetPriority,
} from "./state.js";
import { saveTodos } from "./storage.js";
import { renderTodos } from "./todos.js";

const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const priorityButtons = document.querySelectorAll(".priority-btn");
const deadlineInput = document.getElementById("deadlineInput");

priorityButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const priority = btn.dataset.priority;
    priorityButtons.forEach((b) => {
      b.classList.remove(
        "ring-4",
        "ring-indigo-300",
        "font-bold",
        "bg-indigo-50",
      );
    });

    setPriority(priority);

    btn.classList.add("ring-4", "ring-indigo-300", "font-bold", "bg-indigo-50");
  });
});

function resetPriorityUI() {
  priorityButtons.forEach((b) => {
    b.classList.remove(
      "ring-4",
      "ring-indigo-300",
      "font-bold",
      "bg-indigo-50",
    );
  });
  resetPriority();
}

function addTodo() {
  const text = input.value.trim();
  const priority = getSelectedPriority();
  const deadlineISO = deadlineInput?.value || "";

  if (!text) {
    alert("Tugas belum diisi ✍️");
    return;
  }

  if (!priority) {
    alert("Pilih level prioritas dulu 🙏");
    return;
  }

  const todos = getTodos();

  const now = new Date();
  const dateISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(now.getDate()).padStart(2, "0")}`;

  const newTodo = {
    id: Date.now(),
    text,
    priority,
    deadlineISO,
    dateISO,
    done: false,
  };

  const updatedTodos = [newTodo, ...todos];

  setTodos(updatedTodos);
  saveTodos(updatedTodos);

  // reset form
  input.value = "";
  deadlineInput.value = "";
  resetPriorityUI();

  renderTodos();
}

addBtn.addEventListener("click", addTodo);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    addTodo();
  }
});

const deleteAllBtn = document.getElementById("deleteAllBtn");

deleteAllBtn?.addEventListener("click", () => {
  if (!confirm("Yakin mau hapus SEMUA tugas nihhh? 😭")) return;

  setTodos([]);
  saveTodos([]);
  renderTodos();
});
