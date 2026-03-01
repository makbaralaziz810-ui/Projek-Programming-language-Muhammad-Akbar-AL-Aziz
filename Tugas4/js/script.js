const nilaiInput = document.getElementById("nilaiInput");
const tentukBtn = document.getElementById("tentukBtn");
const resetBtn = document.getElementById("resetBtn");
const errorMsg = document.getElementById("errorMsg");
const resultContainer = document.getElementById("resultContainer");
const gradeBox = document.getElementById("gradeBox");
const gradeLetter = document.getElementById("gradeLetter");
const gradeDesc = document.getElementById("gradeDesc");

// Function untuk menentukan grade dengan percabangan majemuk
function determineGrade(nilai) {
  if (nilai > 85) {
    return {
      grade: "A",
      desc: "Sangat Memuaskan",
      className: "grade-a",
    };
  } else if (nilai > 75) {
    return {
      grade: "B",
      desc: "Memuaskan",
      className: "grade-b",
    };
  } else if (nilai > 65) {
    return {
      grade: "C",
      desc: "Cukup",
      className: "grade-c",
    };
  } else if (nilai > 50) {
    return {
      grade: "D",
      desc: "Kurang",
      className: "grade-d",
    };
  } else {
    return {
      grade: "E",
      desc: "Sangat Kurang",
      className: "grade-e",
    };
  }
}

// Event handler untuk tombol Tentukan Grade
tentukBtn.addEventListener("click", () => {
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

  // Tentukan grade menggunakan percabangan majemuk
  const result = determineGrade(nilai);

  // Tampilkan hasil
  gradeLetter.textContent = result.grade;
  gradeDesc.textContent = result.desc;

  // Update class untuk styling
  gradeBox.className = "grade-box " + result.className;

  // Show result container
  resultContainer.classList.add("show");
});

// Event handler untuk tombol Reset
resetBtn.addEventListener("click", () => {
  nilaiInput.value = "";
  errorMsg.textContent = "";
  errorMsg.classList.remove("show");
  resultContainer.classList.remove("show");
  gradeLetter.textContent = "";
  gradeDesc.textContent = "";
  gradeBox.className = "grade-box";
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
