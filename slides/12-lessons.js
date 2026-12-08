window.CorbiDeck.registerSlide({
  className: 'slide',
  html: `
<div class="eyebrow">Backup · What we learned</div>
<h2>What building it taught us</h2>
${window.CorbiDeck.renderCardsGrid([
  {
    title: 'Models imagine well',
    body: '…and count badly. Exact areas, heights and setbacks need code, not prompting.',
  },
  {
    title: 'Sensors beat instructions',
    body: 'Telling the model "don\'t float slabs" helps a little. Measuring the scene and sending the error back works.',
  },
  {
    title: 'Iteration is the product',
    body: 'The value is in the edit, check, fix loop, not the first answer.',
  },
  {
    title: 'Narrow to go deep',
    body: 'Three 3D apps was too wide. One app done properly taught us what the others will need.',
  },
  {
    title: 'Runs cost real money',
    body: '$28 to $40 per build on the strongest model, so cost belongs in the design.',
  },
  {
    title: 'Fantasy is the simpler case',
    body: 'Game-style models came out well early because they are easier to model. Buildings need exact numbers, planning and hand-off.',
  },
])}`,
});
