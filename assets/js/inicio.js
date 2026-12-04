const slides = Array.from(document.querySelectorAll('.carrossel .slide'));
const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
let atual = 0;
let intervalo;

function trocarDestaque() {
  slides[atual].classList.remove('ativa');
  slides[atual].setAttribute('aria-hidden', 'true');
  atual = (atual + 1) % slides.length;
  slides[atual].classList.add('ativa');
  slides[atual].removeAttribute('aria-hidden');
}

function programarRotacao() {
  clearInterval(intervalo);
  if (!document.hidden && !movimentoReduzido.matches && slides.length > 1) {
    intervalo = setInterval(trocarDestaque, 7000);
  }
}

document.addEventListener('visibilitychange', programarRotacao);
movimentoReduzido.addEventListener('change', programarRotacao);
programarRotacao();
