(() => {
  const slides = [];

  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function registerSlide(spec) {
    slides.push(spec);
  }

  function renderCardsGrid(cards, columns = 3) {
    const items = cards
      .map((card) => `<div class="card"><h3>${esc(card.title)}</h3><p>${esc(card.body)}</p></div>`)
      .join('');
    return `<div class="grid${columns}">${items}</div>`;
  }

  function renderStorySlide({ eyebrow, title, messages, steps }) {
    const chatHtml = messages
      .map((msg) => {
        const who = msg.who || (msg.corbi ? 'Corbi' : 'You');
        const cls = msg.corbi ? 'msg corbi' : 'msg you';
        const tag = msg.tag ? `<div class="tag">${esc(msg.tag)}</div>` : '';
        return `<div class="${cls}" data-s="${msg.step}"><div class="who">${esc(who)}</div>${esc(msg.text)}${tag}</div>`;
      })
      .join('');

    const stageHtml = steps
      .map((shots, stepIndex) => {
        const figures = shots
          .map(
            (shot) =>
              `<figure class="shot"><img src="${esc(shot.src)}" alt="${esc(shot.caption)}"><figcaption>${esc(shot.caption)}</figcaption></figure>`
          )
          .join('');
        return `<div class="shots" data-s="${stepIndex}"><div class="row">${figures}</div></div>`;
      })
      .join('');

    return {
      className: 'slide story',
      attrs: { 'data-steps': String(steps.length) },
      html: `<div class="eyebrow">${esc(eyebrow)}</div><h2>${esc(title)}</h2><div class="wrap"><div class="chat">${chatHtml}</div><div class="stage">${stageHtml}</div></div>`,
    };
  }

  window.CorbiDeck = {
    slides,
    esc,
    registerSlide,
    renderCardsGrid,
    renderStorySlide,
  };
})();
