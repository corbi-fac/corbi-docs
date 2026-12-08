window.CorbiDeck.registerSlide({
  className: 'slide',
  html: `
<div class="eyebrow">Backup · The gap</div>
<h2>What it takes to reach the business case</h2>
${window.CorbiDeck.renderCardsGrid(
  [
    {
      title: 'Planning links',
      body: 'Limits from the brief, site designations from open planning data, local plan policy, and an envelope the massing must fit.',
    },
    {
      title: 'Useful massing',
      body: 'Gross and net areas per floor, plot ratio, site coverage, several options, and the schedule checked room by room.',
    },
    {
      title: 'BIM for architects',
      body: 'IFC with storeys, spaces and typed elements from the tags we already have; then Rhino and Revit.',
    },
    {
      title: 'Spatial design',
      body: 'Rooms placed in plan, adjacencies, cores sized from the regulations, daylight.',
    },
  ],
  4
)}
<a class="more" href="gap.html">The full gap analysis →</a>`,
});
