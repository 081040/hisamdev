const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".portfolio-accordion").forEach((detail) => {
  detail.addEventListener("toggle", () => {
    const icon = detail.querySelector(".accordion-icon");
    icon.textContent = detail.open ? "−" : "+";
  });
});

function openDetailsForHash(hash) {
  if (!hash || hash === "#") return;
  const target = document.querySelector(hash);
  if (target && target.tagName === "DETAILS") target.open = true;
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => openDetailsForHash(link.getAttribute("href")));
});

window.addEventListener("hashchange", () => openDetailsForHash(window.location.hash));
openDetailsForHash(window.location.hash);

const portraitButton = document.querySelector(".portrait-frame");
portraitButton.addEventListener("click", () => {
  const zoomed = portraitButton.classList.toggle("is-zoomed");
  portraitButton.setAttribute("aria-pressed", String(zoomed));
  portraitButton.setAttribute("aria-label", zoomed ? "Zoom out of portrait" : "Zoom in on portrait");
});

const themeButtons = document.querySelectorAll("[data-theme-option]");
const savedTheme = localStorage.getItem("hisamdev-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

function setTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem("hisamdev-theme", theme);
  themeButtons.forEach((button) => {
    const active = button.dataset.themeOption === theme;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

setTheme(savedTheme || preferredTheme);

themeButtons.forEach((button) => {
  button.addEventListener("click", () => setTheme(button.dataset.themeOption));
});
