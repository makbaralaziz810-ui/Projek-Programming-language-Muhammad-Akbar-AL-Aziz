const nilaiInput = document.getElementById("nilaiInput");
const cekBtn = document.getElementById("cekBtn");
const resetBtn = document.getElementById("resetBtn");
const errorMsg = document.getElementById("errorMsg");
const resultContainer = document.getElementById("resultContainer");
const resultMessage = document.getElementById("resultMessage");

// Event handler untuk tombol Cek
cekBtn.addEventListener("click", () => {
  const nilaiStr = nilaiInput.value.trim();

  // Clear previous messages
  errorMsg.textContent = "";
  errorMsg.classList.remove("show");
  resultContainer.classList.remove("show");

  // Validasi: input kosong
  if (nilaiStr === "") {
    errorMsg.textContent = "Mohon masukkan nilai terlebih dahulu!";
    errorMsg.classList.add("show");
    return;
  }

  // Convert ke number
  const nilai = parseFloat(nilaiStr);

  // Validasi: bukan angka
  if (isNaN(nilai)) {
    errorMsg.textContent = "Input harus berupa angka yang valid!";
    errorMsg.classList.add("show");
    return;
  }

  // Validasi: range 0-100
  if (nilai < 0 || nilai > 100) {
    errorMsg.textContent = "Nilai harus berada di antara 0-100!";
    errorMsg.classList.add("show");
    return;
  }

  // Percabangan untuk menentukan kelulusan
  if (nilai >= 75) {
    resultMessage.textContent = `Selamat, Anda LULUS! (Nilai: ${nilai})`;
    resultMessage.className = "result-message lulus";
  } else {
    resultMessage.textContent = `Maaf, Anda TIDAK LULUS. (Nilai: ${nilai})`;
    resultMessage.className = "result-message tidak-lulus";
  }

  resultContainer.classList.add("show");
});

// Event handler untuk tombol Reset
resetBtn.addEventListener("click", () => {
  nilaiInput.value = "";
  errorMsg.textContent = "";
  errorMsg.classList.remove("show");
  resultContainer.classList.remove("show");
  resultMessage.textContent = "";
  nilaiInput.focus();
});

// Clear hasil ketika user mengetik di input
nilaiInput.addEventListener("input", () => {
  if (resultContainer.classList.contains("show")) {
    resultContainer.classList.remove("show");
  }
  if (errorMsg.classList.contains("show")) {
    errorMsg.classList.remove("show");
  }
});

// Focus input saat halaman load
document.addEventListener("DOMContentLoaded", () => {
  nilaiInput.focus();
});
