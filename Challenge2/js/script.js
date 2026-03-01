const loginBtn = document.getElementById("loginBtn");
const messageEl = document.getElementById("message");

loginBtn.addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  messageEl.textContent = "";
  messageEl.className = "message";

  if (!username || !password) {
    messageEl.textContent = "Username dan password tidak boleh kosong.";
    messageEl.classList.add("fail");
    return;
  }

  if (username === "Admin" && password === "admin12345") {
    messageEl.textContent = "Login Berhasil";
    messageEl.classList.add("success");
  } else {
    messageEl.textContent = "Login Gagal";
    messageEl.classList.add("fail");
  }
});
