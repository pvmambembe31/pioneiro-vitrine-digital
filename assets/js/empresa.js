const gallery = document.querySelector(".galeria");
const slides = [...gallery.querySelectorAll("figure")];
const control = gallery.querySelector("button");
const preference = matchMedia("(prefers-reduced-motion: reduce)");
let paused = preference.matches;
let current = 0;
let timer;

function updatePlayback() {
  clearInterval(timer);
  control.hidden = false;
  control.textContent = paused ? "Reproduzir" : "Pausar";
  control.setAttribute("aria-label", control.textContent + " sequência de imagens");
  if (paused || document.hidden) return;
  timer = setInterval(() => {
    slides[current].classList.remove("visivel");
    slides[current].setAttribute("aria-hidden", "true");
    current = (current + 1) % slides.length;
    slides[current].classList.add("visivel");
    slides[current].removeAttribute("aria-hidden");
  }, 6500);
}

control.addEventListener("click", () => { paused = !paused; updatePlayback(); });
preference.addEventListener("change", () => { paused = preference.matches; updatePlayback(); });
document.addEventListener("visibilitychange", updatePlayback);
updatePlayback();
