const themeToggle = document.querySelector("#themeToggle");
const printButton = document.querySelector("#printButton");
const savedTheme = localStorage.getItem("resume-theme-apple");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
} else if (savedTheme === "light") {
  document.body.classList.remove("dark");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("resume-theme-apple", document.body.classList.contains("dark") ? "dark" : "light");
});

printButton.addEventListener("click", () => {
  window.print();
});
