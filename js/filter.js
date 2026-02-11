import { setFilterDate } from "./state.js";
import { renderTodos } from "./todos.js";

const filterDate = document.getElementById("filterDate");
const clearFilterBtn = document.getElementById("clearFilterBtn");

filterDate?.addEventListener("change", () => {
  setFilterDate(filterDate.value);
  renderTodos();
});

clearFilterBtn?.addEventListener("click", () => {
  filterDate.value = "";
  setFilterDate("");
  renderTodos();
});
