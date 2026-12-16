// mikeanthony.work

const loader = document.getElementById("preloader");

// ---------- Theme (dark / light), remembered per visitor ----------
function applyTheme(light) {
  document.body.classList.toggle("light-mode", light);
  document.querySelectorAll(".needtobeinvert").forEach((el) => {
    el.classList.toggle("invertapplied", light);
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", light ? "#ece7e1" : "#11111b");
}

function visualmode() {
  const light = !document.body.classList.contains("light-mode");
  applyTheme(light);
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch (e) {}
}

try {
  if (localStorage.getItem("theme") === "light") applyTheme(true);
} catch (e) {}

// ---------- Preloader ----------
window.addEventListener("load", () => {
  if (loader) loader.style.display = "none";
});

// ---------- Mobile menu ----------
function setMenu(open) {
  document.body.classList.toggle("stopscrolling", open);
  document.getElementById("mobiletogglemenu").classList.toggle("show-toggle-menu", open);
  document.getElementById("burger-bar1").classList.toggle("hamburger-animation1", open);
  document.getElementById("burger-bar2").classList.toggle("hamburger-animation2", open);
  document.getElementById("burger-bar3").classList.toggle("hamburger-animation3", open);
  document.getElementById("hamburger-button").setAttribute("aria-expanded", String(open));
}

function hamburgerMenu() {
  setMenu(!document.getElementById("mobiletogglemenu").classList.contains("show-toggle-menu"));
}

function hidemenubyli() {
  setMenu(false);
}

// ---------- Active nav tab + back-to-top button ----------
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".navbar .navbar-tabs .navbar-tabs-ul li");
const mobileNavLi = document.querySelectorAll(".mobiletogglemenu .mobile-navbar-tabs-ul li");
const backToTop = document.getElementById("backtotopbutton");

function onScroll() {
  let current = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 200) current = section.getAttribute("id");
  });
  navLi.forEach((li) => li.classList.toggle("activeThistab", li.classList.contains(current)));
  mobileNavLi.forEach((li) =>
    li.classList.toggle("activeThismobiletab", li.classList.contains(current))
  );
  if (backToTop) backToTop.style.display = window.scrollY > 400 ? "block" : "none";
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function scrolltoTopfunction() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
