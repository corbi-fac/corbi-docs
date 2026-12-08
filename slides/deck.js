(() => {
  const deckEl = document.getElementById('deck');
  const countEl = document.getElementById('count');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  const slideEls = window.CorbiDeck.slides.map((spec) => {
    const section = document.createElement('section');
    section.className = spec.className || 'slide';
    if (spec.attrs) {
      Object.entries(spec.attrs).forEach(([key, value]) => section.setAttribute(key, value));
    }
    section.innerHTML = spec.html;
    deckEl.appendChild(section);
    return section;
  });

  let index = Math.max(0, Math.min(slideEls.length - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1));
  const subStep = new Map();

  function setSub(el, step) {
    subStep.set(el, step);
    el.querySelectorAll('[data-s]').forEach((node) => {
      const n = +node.dataset.s;
      node.classList.toggle('seen', n <= step);
      node.classList.toggle('now', n === step);
    });
    const chat = el.querySelector('.chat');
    if (chat) chat.scrollTop = chat.scrollHeight;
  }

  slideEls.forEach((el) => {
    if (el.dataset.steps) setSub(el, 0);
  });

  function updateHud() {
    const el = slideEls[index];
    const steps = +el.dataset.steps || 0;
    const step = subStep.get(el) || 0;
    countEl.textContent = `${index + 1} / ${slideEls.length}${steps ? ` · step ${step + 1}/${steps}` : ''}`;
    prevBtn.disabled = index === 0 && step === 0;
    nextBtn.disabled = index === slideEls.length - 1 && (!steps || step === steps - 1);
  }

  function show(nextIndex, direction) {
    index = Math.max(0, Math.min(slideEls.length - 1, nextIndex));
    slideEls.forEach((el, k) => el.classList.toggle('on', k === index));
    const el = slideEls[index];
    if (el.dataset.steps) setSub(el, direction < 0 ? +el.dataset.steps - 1 : 0);
    updateHud();
    history.replaceState(null, '', `#${index + 1}`);
  }

  function go(delta) {
    const el = slideEls[index];
    const steps = +el.dataset.steps || 0;
    if (steps) {
      const nextStep = subStep.get(el) + delta;
      if (nextStep >= 0 && nextStep < steps) {
        setSub(el, nextStep);
        updateHud();
        return;
      }
    }
    show(index + delta, delta);
  }

  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => go(1));

  addEventListener('keydown', (event) => {
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(event.key)) {
      event.preventDefault();
      go(1);
    } else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(event.key)) {
      event.preventDefault();
      go(-1);
    } else if (event.key === 'Home') {
      show(0, 1);
    } else if (event.key === 'End') {
      show(slideEls.length - 1, 1);
    }
  });

  addEventListener('click', (event) => {
    if (event.target.closest('a, button')) return;
    go(event.clientX > innerWidth / 3 ? 1 : -1);
  });

  show(index, 1);
})();
