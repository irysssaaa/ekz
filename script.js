const links = document.querySelectorAll(".item");
const out = document.getElementById("out");

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); // щоб href="#" не стрибав

    // прибрати заливку з попереднього
    links.forEach((a) => a.classList.remove("active"));

    // додати заливку натиснутому
    link.classList.add("active");

    // переписати текст
    out.textContent = link.textContent;
  });
});
