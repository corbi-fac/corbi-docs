window.CorbiDeck.registerSlide({
  className: 'slide',
  html: `
<div class="eyebrow">3 / 3 · Business value</div>
<h2>The business case</h2>
<div style="display:grid; grid-template-columns: 2fr 1fr; gap:16px; align-items:stretch;">
  <div class="card"><h3>The case</h3><p class="big">Corbi helps with the days spent reading the brief, researching the requirements, and iterating on the massing (model prototypes).</p></div>
  <div class="card" style="padding:14px 18px; display:flex; flex-direction:column; justify-content:center; gap:4px;">
    <div class="eyebrow">Typical run cost · Opus 5.5 → Blender</div>
    <p class="muted" style="font-size:clamp(13px, 1.1vw, 15px);">Prompt <b>~$28</b> · Image <b>~$36</b> · PDF brief <b>~$40</b></p>
  </div>
</div>
<h3 style="margin:0;">Limitations and future scope</h3>
<figure class="fig">
  <svg viewBox="0 0 1120 250" role="img" aria-label="Limitations and future scope flow in five steps. 1. Read brief and site: reads brief and map, missing planning rules. 2. Build and check model: builds 3D shape and checks mesh, missing brief and size checks. 3. Edit in chat: change model from feedback, works today, loops back to rebuild and recheck. Gate: architect approves shape. 4. Materials and look: style, finishes, facade, not yet. Gate: architect approves look. 5. Plans and export: floor plans and CAD/BIM export, only Blender files today. Built-in support underneath: Building regulations (works today), Architect sign-off (not enforced yet), Quality tests (checks 3D model only).">
    <defs><marker id="g-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker></defs>

    <rect x="14" y="42" width="190" height="92" rx="8" class="k-mcp"/>
    <text x="109" y="66" text-anchor="middle" class="th">1. Read brief &amp; site</text>
    <text x="28" y="88" class="tx">Reads brief &amp; map</text>
    <text x="28" y="114" class="tw">Missing: planning rules</text>

    <rect x="224" y="42" width="190" height="92" rx="8" class="k-mcp"/>
    <text x="319" y="66" text-anchor="middle" class="th">2. Build &amp; check model</text>
    <text x="238" y="88" class="tx">Builds 3D shape &amp; checks</text>
    <text x="238" y="114" class="tw">Missing: brief &amp; size checks</text>

    <rect x="434" y="42" width="180" height="92" rx="8" class="k-db"/>
    <text x="524" y="66" text-anchor="middle" class="th">3. Edit in chat</text>
    <text x="448" y="88" class="tx">Updates from feedback</text>
    <text x="448" y="114" class="ta">Works today</text>

    <line x1="204" y1="88" x2="222" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="414" y1="88" x2="432" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="614" y1="88" x2="652" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="834" y1="88" x2="872" y2="88" class="e" marker-end="url(#g-a)"/>

    <path d="M524 42 V22 H319 V40" class="e-a" marker-end="url(#g-a)"/>
    <text x="421" y="15" text-anchor="middle" class="ta">"lower B by 2 floors" → rebuild &amp; recheck</text>

    <line x1="634" y1="42" x2="634" y2="150" stroke="var(--mcp)" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="634" y="166" text-anchor="middle" class="tl" style="fill:var(--mcp)">approve shape</text>

    <rect x="654" y="42" width="180" height="92" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="744" y="66" text-anchor="middle" class="th">4. Materials &amp; look</text>
    <text x="668" y="88" class="tx">Style, finishes, façade</text>
    <text x="668" y="114" class="tw">Not yet</text>

    <line x1="854" y1="42" x2="854" y2="150" stroke="var(--mcp)" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="854" y="166" text-anchor="middle" class="tl" style="fill:var(--mcp)">approve look</text>

    <rect x="874" y="42" width="232" height="92" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="990" y="66" text-anchor="middle" class="th">5. Plans &amp; export</text>
    <text x="888" y="88" class="tx">Floor plans + CAD/BIM export</text>
    <text x="888" y="114" class="tw">Only Blender files today</text>

    <text x="14" y="190" class="ts">Built-in support:</text>
    <rect x="14" y="200" width="350" height="38" rx="8" class="k-db"/>
    <text x="28" y="224" class="tl">Building regulations</text>
    <text x="235" y="224" class="ta">Works today</text>

    <rect x="385" y="200" width="350" height="38" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="399" y="224" class="tl">Architect sign-off</text>
    <text x="580" y="224" class="tw">Not enforced yet</text>

    <rect x="756" y="200" width="350" height="38" rx="8" class="k-mcp"/>
    <text x="770" y="224" class="tl">Quality tests</text>
    <text x="900" y="224" class="tx">3D model only</text>
  </svg>
</figure>
<a class="more" href="gap.html#harness">The plan in detail →</a>`,
});
