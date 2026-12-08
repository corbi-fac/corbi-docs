window.CorbiDeck.registerSlide({
  className: 'slide',
  html: `
<div class="eyebrow">Backup · Evals</div>
<h2>How we would measure it</h2>
${window.CorbiDeck.renderCardsGrid(
  [
    {
      title: 'Brief reading',
      body: 'Answer files for the six briefs, written by an architect. Areas within 5%, limits exact.',
    },
    {
      title: 'Options',
      body: 'Every brief gets at least one option that passes the area, site and envelope checks.',
    },
    {
      title: 'Judged with Jev',
      body: 'Typed calls with a confidence score, cheap enough to run on every case. Pinned version, measured against a hand-labelled set first.',
    },
    {
      title: 'Time and cost',
      body: "Brief to options against an architect's own estimate, and cost per run from the token counts.",
    },
  ],
  4
)}
<a class="more" href="gap.html#evals">Evals in detail →</a>`,
});
