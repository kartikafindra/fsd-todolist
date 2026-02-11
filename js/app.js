import { setTodos } from "./state.js";
import { loadTodos } from "./storage.js";
import { renderTodos } from "./todos.js";

import "./input.js";
import "./profile.js";
import "./datetime.js";
import "./filter.js";

function init() {
  setTodos(loadTodos());
  renderTodos();
}

init();
