
const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch {}

const isDark = () =>
  root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("theme-toggle");
  const label = () => (button.textContent = isDark() ? "light mode" : "dark mode");

  button.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
    label();
  });

  systemDark.addEventListener("change", label);
  label();
});
