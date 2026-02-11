const STORAGE_KEY_TODOS = "todo_app_v3_todos";
const STORAGE_KEY_PROFILE = "todo_app_v3_profile";

export function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY_TODOS, JSON.stringify(todos));
}

export function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TODOS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getProfile() {
  try {
    return (
      JSON.parse(localStorage.getItem(STORAGE_KEY_PROFILE)) || {
        name: "Kartika Findra",
        role: "FSD Member",
      }
    );
  } catch {
    return {
      name: "Kartika Findra",
      role: "FSD Member",
    };
  }
}

export function saveProfile(profile) {
  localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
}
