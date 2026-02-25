const copyBtn = document.getElementById("copyBtn");
const promptBox = document.getElementById("promptBox");
const emptyState = document.getElementById("emptyState");
const errorState = document.getElementById("errorState");
const statusBadge = document.querySelector(".status-badge");
const taskName = document.getElementById("taskName");
const taskDetails = document.getElementById("taskDetails");
const saveDraftBtn = document.querySelector(".btn-primary");

function setStatus(text, className) {
  statusBadge.textContent = text;
  statusBadge.classList.remove("status-not-started", "status-in-progress", "status-shipped");
  statusBadge.classList.add(className);
}

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptBox.value);
    setStatus("In Progress", "status-in-progress");
  } catch {
    errorState.hidden = false;
    errorState.textContent = "Clipboard copy failed. Copy manually from the prompt box and continue.";
  }
});

saveDraftBtn.addEventListener("click", () => {
  const hasTaskName = taskName.value.trim().length > 0;
  const hasTaskDetails = taskDetails.value.trim().length > 0;

  if (!hasTaskName || !hasTaskDetails) {
    errorState.hidden = false;
    emptyState.hidden = true;
    errorState.textContent = "Unable to save because required fields are missing. Add a task name and implementation notes, then try again.";
    return;
  }

  errorState.hidden = true;
  emptyState.hidden = true;
  setStatus("In Progress", "status-in-progress");
});
