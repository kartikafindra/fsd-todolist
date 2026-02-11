const dateEl = document.getElementById("currentDate");
const timeEl = document.getElementById("currentTime");

function updateDateTime() {
  const now = new Date();

  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString("en-EN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  if (timeEl) {
    timeEl.textContent = now.toLocaleTimeString("en-En", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }
}

updateDateTime();
setInterval(updateDateTime, 1000);
