export function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function formatIDDateLongFromISO(iso) {
  if (!iso) return "";

  const date = new Date(iso);
  if (isNaN(date)) return "";

  return date.toLocaleDateString("en-EN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function isOverdue(todo) {
  if (!todo?.deadlineISO || todo.done) return false;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = todo.deadlineISO.split("-").map(Number);
  const deadline = new Date(y, m - 1, d);

  return deadline < today;
}
