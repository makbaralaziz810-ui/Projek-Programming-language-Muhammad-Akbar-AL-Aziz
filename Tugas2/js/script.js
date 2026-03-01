const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const hitungBtn = document.getElementById("hitungBtn");
const resetBtn = document.getElementById("resetBtn");
const errorMsg = document.getElementById("errorMsg");
const resultsContainer = document.getElementById("resultsContainer");

const additionEl = document.getElementById("addition");
const subtractionEl = document.getElementById("subtraction");
const multiplicationEl = document.getElementById("multiplication");
const divisionEl = document.getElementById("division");

hitungBtn.addEventListener("click", () => {
  const n1 = num1Input.value.trim();
  const n2 = num2Input.value.trim();

  errorMsg.textContent = "";

  if (n1 === "" || n2 === "") {
    errorMsg.textContent = "Mohon isi kedua angka terlebih dahulu!";
    resultsContainer.classList.remove("show");
    return;
  }

  const num1 = parseFloat(n1);
  const num2 = parseFloat(n2);

  if (isNaN(num1) || isNaN(num2)) {
    errorMsg.textContent = "Input harus berupa angka yang valid!";
    resultsContainer.classList.remove("show");
    return;
  }

  // calculations
  const addition = num1 + num2;
  const subtraction = num1 - num2;
  const multiplication = num1 * num2;
  let division;

  if (num2 === 0) {
    division = "Tidak bisa dibagi 0!";
  } else {
    division = (num1 / num2).toFixed(2);
  }

  // display results
  additionEl.textContent = addition.toFixed(2);
  subtractionEl.textContent = subtraction.toFixed(2);
  multiplicationEl.textContent = multiplication.toFixed(2);
  divisionEl.textContent = division;

  resultsContainer.classList.add("show");
});

resetBtn.addEventListener("click", () => {
  num1Input.value = "";
  num2Input.value = "";
  errorMsg.textContent = "";
  resultsContainer.classList.remove("show");

  additionEl.textContent = "-";
  subtractionEl.textContent = "-";
  multiplicationEl.textContent = "-";
  divisionEl.textContent = "-";

  num1Input.focus();
});

// clear results when inputs change
num1Input.addEventListener("input", () => {
  if (resultsContainer.classList.contains("show")) {
    resultsContainer.classList.remove("show");
    errorMsg.textContent = "";
  }
});

num2Input.addEventListener("input", () => {
  if (resultsContainer.classList.contains("show")) {
    resultsContainer.classList.remove("show");
    errorMsg.textContent = "";
  }
});
