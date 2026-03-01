// sample data for tasks and challenges
const tasks = [
  {
    title: "Tugas 1 - Kalkulator",
    desc: "Form input data dengan validasi",
    status: "done",
    path: "../Tugas1/index.html",
  },
  {
    title: "Tugas 2 - Form",
    desc: "kalkulator sederhana dengan validasi input",
    status: "done",
    path: "../Tugas2/index.html",
  },
  {
    title: "Tugas 3 - Percabangan1",
    desc: "Percabangan if ",
    status: "done",
    path: "../Tugas3/index.html",
  },
  {
    title: "Tugas 4 - Percabangan2",
    desc: "Percabangan Majemuk",
    status: "done",
    path: "../Tugas4/index.html",
  },
];

const challenges = [
  {
    title: "Challenge 1 - Kalkulator",
    desc: "Kalkulator dengan pilihan operator",
    status: "Done",
    path: "../Challenge1/Index.html",
  },
  {
    title: "Challenge 2 - Sistem Login",
    desc: "Aplikasi login sederhana",
    status: "done",
    path: "../Challenge2/index.html",
  },
  {
    title: "Challenge 3 - Tebak angka",
    desc: "Aplikasi minigame tebak angka ",
    status: "done",
    path: "../Challenge3/index.html",
  },
];

function createCard(item) {
  const card = document.createElement("div");
  card.className = "card";

  const h3 = document.createElement("h3");
  h3.textContent = item.title;
  card.appendChild(h3);

  const p = document.createElement("p");
  p.textContent = item.desc;
  card.appendChild(p);

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const badge = document.createElement("span");
  badge.className = "badge " + (item.status === "new" ? "new" : "done");
  badge.textContent = item.status === "new" ? "Baru" : "Selesai";
  footer.appendChild(badge);

  const btn = document.createElement("a");
  btn.href = item.path;
  btn.textContent = "Buka";
  btn.className = "card-btn";
  btn.setAttribute("role", "button");
  footer.appendChild(btn);

  card.appendChild(footer);

  return card;
}

function populateGrid(container, data) {
  data.forEach((item) => {
    const card = createCard(item);
    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const taskGrid = document.getElementById("task-grid");
  const challengeGrid = document.getElementById("challenge-grid");
  if (taskGrid) populateGrid(taskGrid, tasks);
  if (challengeGrid) populateGrid(challengeGrid, challenges);
});
