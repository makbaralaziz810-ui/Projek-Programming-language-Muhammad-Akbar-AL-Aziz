let secretNumber;
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");
const messageEl = document.getElementById("message");

function generateNumber() {
  secretNumber = Math.floor(Math.random() * 10) + 1;
  console.log("Secret (for debug):", secretNumber);
}

function showMessage(text) {
  messageEl.textContent = text;
  messageEl.classList.add("show");
}

guessBtn.addEventListener("click", () => {
  const guessStr = guessInput.value.trim();
  messageEl.classList.remove("show");

  if (guessStr === "") {
    showMessage("Silakan masukkan tebakan.");
    return;
  }

  const guess = parseInt(guessStr, 10);
  if (isNaN(guess) || guess < 1 || guess > 10) {
    showMessage("Tebakan harus angka antara 1 dan 10.");
    return;
  }

  if (guess === secretNumber) {
    showMessage("Tebakan anda benar!");
  } else {
    showMessage("Tebakan anda salah!");
  }
});

resetBtn.addEventListener("click", () => {
  generateNumber();
  guessInput.value = "";
  messageEl.classList.remove("show");
  guessInput.focus();
});

document.addEventListener("DOMContentLoaded", () => {
  generateNumber();
  guessInput.focus();
});
