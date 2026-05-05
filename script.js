const toggleBtn = document.getElementById("themeToggle");
const root = document.documentElement;

// load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
}

// toggle theme
toggleBtn.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");

  if (current === "dark") {
    root.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
  } else {
    root.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
});
