const menu = document.querySelector("#menu");
const nav = document.querySelector("#navigation");
const languagePicker = document.querySelector("#language");
const languageKey = "puntopunto.language";
const controlLabels = {
  en: {openMenu: "Open navigation", closeMenu: "Close navigation", play: "Watch animation", replay: "Replay animation", finish: "Show finished chart"},
  it: {openMenu: "Apri navigazione", closeMenu: "Chiudi navigazione", play: "Guarda l’animazione", replay: "Rivedi l’animazione", finish: "Mostra il risultato"}
};

let language = document.documentElement.lang;
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? controlLabels[language].closeMenu : controlLabels[language].openMenu);
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
if ("IntersectionObserver" in window) {
  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        reveals.unobserve(entry.target);
      }
    }
  }, {threshold:.16});
  document.querySelectorAll(".tool,.sampler,.demo-copy,.faq").forEach(el => {
    el.classList.add("reveal");
    reveals.observe(el);
  });
  const sections = new IntersectionObserver(entries => {
    const visible = entries.find(entry => entry.isIntersecting);
    if (visible) for (const link of nav.querySelectorAll("a")) {
      if (link.hash === "#" + visible.target.id) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    }
  }, {rootMargin:"0px 0px -50% 0px"});
  document.querySelectorAll("main section[id]").forEach(el => sections.observe(el));
}

const film = document.querySelector("#stitch-film");
const playButton = document.querySelector("#playback");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const poster = film.getAttribute("src");
let playing = false;
let playCount = 0;
let endTimer;
let observer;

function updatePlaybackLabel() {
  const labels = controlLabels[language];
  playButton.textContent = playing ? labels.finish : (playCount ? labels.replay : labels.play);
}

function finishFilm() {
  clearTimeout(endTimer);
  film.onload = null;
  film.onerror = null;
  playing = false;
  film.src = poster;
  updatePlaybackLabel();
}

function playFilm() {
  observer?.disconnect();
  playing = true;
  updatePlaybackLabel();
  film.onload = () => {
    endTimer = setTimeout(finishFilm, 6570);
  };
  film.onerror = finishFilm;
  film.src = document.documentElement.dataset.media + "assets/fiore-di-primavera.gif?play=" + (++playCount);
}

playButton.hidden = false;
playButton.addEventListener("click", () => playing ? finishFilm() : playFilm());
if ("IntersectionObserver" in window && !motion.matches) {
  observer = new IntersectionObserver(entries => {
    if (!motion.matches && entries.some(entry => entry.isIntersecting)) playFilm();
  }, { threshold: 0.45 });
  observer.observe(film);
}
motion.addEventListener("change", () => {
  if (motion.matches) {
    observer?.disconnect();
    finishFilm();
  }
});

const basePath = document.documentElement.dataset.base;
const nodes = [];
for (const attribute of ["textContent", "alt", "aria-label", "content"]) {
  const marker = attribute === "textContent" ? "data-i18n" : "data-i18n-" + attribute;
  for (const element of document.querySelectorAll("[" + marker + "]")) {
    nodes.push({element, attribute, key: element.getAttribute(marker)});
  }
}
const canonical = document.querySelector('link[rel="canonical"]');
function applyLanguage(choice) {
  language = choice === "it" ? "it" : "en";
  document.documentElement.lang = language;
  languagePicker.value = language;
  try { localStorage.setItem(languageKey, language); } catch { /* Storage is optional. */ }
  for (const {element, attribute, key} of nodes) {
    const value = locales[language][key];
    if (attribute === "textContent") element.textContent = value;
    else element.setAttribute(attribute, value);
  }
  canonical.href = document.querySelector('link[hreflang="' + language + '"]').href;
  setMenu(nav.classList.contains("open"));
  updatePlaybackLabel();
}
function selectLanguage(choice, replace = false) {
  const path = basePath + choice + "/";
  if (location.pathname !== path) {
    const url = path + location.search + location.hash;
    if (replace) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  }
  applyLanguage(choice);
}
function routeLanguage() {
  const route = location.pathname.slice(basePath.length).split("/")[0];
  if (route === "en" || route === "it") return route;
  try { return localStorage.getItem(languageKey) === "it" ? "it" : "en"; }
  catch { return "en"; }
}
const initialLanguage = routeLanguage();
if (initialLanguage !== language) selectLanguage(initialLanguage, true);
else {
  history.replaceState({...history.state, landingLanguage: initialLanguage}, "");
  applyLanguage(initialLanguage);
}
languagePicker.addEventListener("change", () => selectLanguage(languagePicker.value));
for (const link of document.querySelectorAll("[data-language-link]")) {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    selectLanguage(link.dataset.languageLink);
  });
}
window.addEventListener("popstate", event => applyLanguage(event.state?.landingLanguage || routeLanguage()));
