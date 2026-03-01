const angka1Input = document.getElementById("angka1");
const angka2Input = document.getElementById("angka2");
const operatorSelect = document.getElementById("operator");
const hitungBtn = document.getElementById("hitungBtn");
const resetBtn = document.getElementById("resetBtn");
const errorMsg = document.getElementById("errorMsg");
const resultContainer = document.getElementById("resultContainer");
const resultText = document.getElementById("resultText");

// Function untuk melakukan perhitungan dengan switch case
function calculateResult(num1, num2, operator) {
  let result;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        return {
          error: true,
          message: "Tidak bisa membagi dengan nol!",
        };
      }
      result = (num1 / num2).toFixed(2);
      break;
    default:
      return {
        error: true,
        message: "Operator tidak valid!",
      };
  }

  return {
    error: false,
    result: result,
  };
}

// Event handler untuk tombol Hitung
hitungBtn.addEventListener("click", () => {
  const num1Str = angka1Input.value.trim();
  const num2Str = angka2Input.value.trim();
  const operator = operatorSelect.value;

  // Clear previous messages
  errorMsg.textContent = "";
  errorMsg.classList.remove("show");
  resultContainer.classList.remove("show");

  // Validasi: input kosong
  if (num1Str === "" || num2Str === "") {
    errorMsg.textContent = "Mohon isi kedua angka terlebih dahulu!";
    errorMsg.classList.add("show");
    return;
  }

  // Convert ke number
  const num1 = parseFloat(num1Str);
  const num2 = parseFloat(num2Str);

  // Validasi: bukan angka
  if (isNaN(num1) || isNaN(num2)) {
    errorMsg.textContent = "Input harus berupa angka yang valid!";
    errorMsg.classList.add("show");
    return;
  }

  // Hitung hasil menggunakan switch case
  const calcResult = calculateResult(num1, num2, operator);

  if (calcResult.error) {
    errorMsg.textContent = calcResult.message;
    errorMsg.classList.add("show");
    return;
  }

  // Tampilkan hasil
  resultText.textContent = `Hasil: ${calcResult.result}`;
  resultContainer.classList.add("show");
});

// Event handler untuk tombol Reset
resetBtn.addEventListener("click", () => {
  angka1Input.value = "";
  angka2Input.value = "";
  operatorSelect.value = "+";
  errorMsg.textContent = "";
  errorMsg.classList.remove("show");
  resultContainer.classList.remove("show");
  resultText.textContent = "";
  angka1Input.focus();
});

// Clear hasil ketika user mengetik di input
angka1Input.addEventListener("input", () => {
  if (resultContainer.classList.contains("show")) {
    resultContainer.classList.remove("show");
  }
  if (errorMsg.classList.contains("show")) {
    errorMsg.classList.remove("show");
  }
});

angka2Input.addEventListener("input", () => {
  if (resultContainer.classList.contains("show")) {
    resultContainer.classList.remove("show");
  }
  if (errorMsg.classList.contains("show")) {
    errorMsg.classList.remove("show");
  }
});

// Focus input saat halaman load
document.addEventListener("DOMContentLoaded", () => {
  angka1Input.focus();
});
