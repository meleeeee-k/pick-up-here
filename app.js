const storageKey = "pick-up-here.note";
const form = document.querySelector("#note-form");
const input = document.querySelector("#note");
const savedNote = document.querySelector("#saved-note");
const nextStep = document.querySelector("#next-step");
const startButton = document.querySelector("#start");
const status = document.querySelector("#status");

function showNote(note) {
  form.hidden = Boolean(note);
  savedNote.hidden = !note;
  nextStep.textContent = note;
}

try {
  showNote(localStorage.getItem(storageKey) ?? "");
} catch {
  status.textContent = "Local storage is unavailable in this browser.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const note = input.value.trim();

  if (!note) {
    status.textContent = "Write one step to get started.";
    input.focus();
    return;
  }

  try {
    localStorage.setItem(storageKey, note);
  } catch {
    status.textContent = "Could not save your note. Check your browser’s storage settings.";
    return;
  }

  form.reset();
  showNote(note);
  status.textContent = "Note saved.";
  startButton.focus();
});

startButton.addEventListener("click", () => {
  try {
    localStorage.removeItem(storageKey);
  } catch {
    status.textContent = "Could not clear your note. Check your browser’s storage settings.";
    return;
  }

  showNote("");
  status.textContent = "Note cleared.";
  input.focus();
});
