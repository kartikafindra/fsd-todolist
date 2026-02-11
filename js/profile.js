import { getProfile, saveProfile } from "./storage.js";

const modal = document.getElementById("profileModal");
const openBtn = document.getElementById("editProfileBtn");
const closeBtn = document.getElementById("closeProfile");
const saveBtn = document.getElementById("saveProfile");

const profileNameEl = document.getElementById("profileName");
const profileRoleEl = document.getElementById("profileRole");

const nameInput = document.getElementById("profileNameInput");
const roleInput = document.getElementById("profileRoleInput");

function renderProfile() {
  const profile = getProfile();
  profileNameEl.textContent = profile.name || "Kartika Findra";
  profileRoleEl.textContent = profile.role || "FSD Member";
}

renderProfile();

//openmodal
openBtn?.addEventListener("click", () => {
  const profile = getProfile();
  nameInput.value = profile.name || "";
  roleInput.value = profile.role || "";
  modal.classList.remove("hidden");
  modal.classList.add("flex");
});

//closemodal
closeBtn?.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

//saveprofile
saveBtn?.addEventListener("click", () => {
  const profile = {
    name: nameInput.value.trim(),
    role: roleInput.value.trim(),
  };

  saveProfile(profile);
  renderProfile();

  modal.classList.add("hidden");
  modal.classList.remove("flex");
});
