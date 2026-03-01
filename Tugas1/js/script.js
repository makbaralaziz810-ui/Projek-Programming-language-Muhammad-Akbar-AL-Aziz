const nameInput = document.getElementById("nameInput");
const showBtn = document.getElementById("showBtn");
const clearBtn = document.getElementById("clearBtn");
const messageEl = document.getElementById("message");

function showMessage(text, isError = false) {
  messageEl.className = "message";
  if (isError) messageEl.classList.add("error");
  messageEl.textContent = "";

  // typing animation
  let i = 0;
  function type() {
    if (i < text.length) {
      messageEl.textContent += text.charAt(i);
      i++;
      setTimeout(type, 50);
    }
  }
  type();

  messageEl.classList.add("show");
}

showBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name === "") {
    showMessage("Silakan masukkan nama terlebih dahulu.", true);
  } else {
    showMessage(`HALO, ${name}, Selamat Belajar JavaScript`);
  }
});

clearBtn.addEventListener("click", () => {
  nameInput.value = "";
  messageEl.textContent = "";
  messageEl.className = "message";
});

nameInput.addEventListener("input", () => {
  if (messageEl.classList.contains("show")) {
    messageEl.textContent = "";
    messageEl.className = "message";
  }
});
