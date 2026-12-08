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
<figure class="fig">
  <svg viewBox="0 0 1120 250" role="img" aria-label="Simplified brief-to-hand-off flow in three stages. Stage 1, Massing: Brief, site and planning (partly built, planning limits not yet); Mass and validate (partly built, no area or brief checks yet); Refine in chat (works today, loops back to rebuild and recheck). Architect gate: approve massing. Stage 2, Approach: materials and facade (not yet). Architect gate: agree approach. Stage 3, Detail and hand off: plans and IFC, Rhino, Revit (only .blend today). Under every step: Regulations search (built), Architect checkpoints (prompt-only today), and Evals (scene checks only).">
    <defs><marker id="g-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker></defs>

    <rect x="14" y="42" width="190" height="92" rx="8" class="k-mcp"/>
    <text x="109" y="66" text-anchor="middle" class="th">1. Brief, site &amp; planning</text>
    <text x="28" y="88" class="tx">PDF + OSM: partly built</text>
    <text x="28" y="114" class="tw">planning limits: not yet</text>

    <rect x="224" y="42" width="190" height="92" rx="8" class="k-mcp"/>
    <text x="319" y="66" text-anchor="middle" class="th">2. Mass &amp; validate</text>
    <text x="238" y="88" class="tx">bpy + mesh/tag checks</text>
    <text x="238" y="114" class="tw">no brief/area checks yet</text>

    <rect x="434" y="42" width="180" height="92" rx="8" class="k-db"/>
    <text x="524" y="66" text-anchor="middle" class="th">3. Refine in chat</text>
    <text x="448" y="88" class="tx">targeted edits + recheck</text>
    <text x="448" y="114" class="ta">works today</text>

    <line x1="204" y1="88" x2="222" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="414" y1="88" x2="432" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="614" y1="88" x2="652" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="834" y1="88" x2="872" y2="88" class="e" marker-end="url(#g-a)"/>

    <path d="M524 42 V22 H319 V40" class="e-a" marker-end="url(#g-a)"/>
    <text x="421" y="15" text-anchor="middle" class="ta">"make B two storeys lower" → rebuild &amp; recheck</text>

    <line x1="634" y1="42" x2="634" y2="150" stroke="var(--mcp)" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="634" y="166" text-anchor="middle" class="tl" style="fill:var(--mcp)">approve massing</text>

    <rect x="654" y="42" width="180" height="92" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="744" y="66" text-anchor="middle" class="th">4. Approach</text>
    <text x="668" y="88" class="tx">materials, façade, language</text>
    <text x="668" y="114" class="tw">not yet</text>

    <line x1="854" y1="42" x2="854" y2="150" stroke="var(--mcp)" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="854" y="166" text-anchor="middle" class="tl" style="fill:var(--mcp)">agree approach</text>

    <rect x="874" y="42" width="232" height="92" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="990" y="66" text-anchor="middle" class="th">5. Detail &amp; hand off</text>
    <text x="888" y="88" class="tx">plans + IFC / Rhino / Revit</text>
    <text x="888" y="114" class="tw">only .blend today</text>

    <text x="14" y="190" class="ts">Under every step:</text>
    <rect x="14" y="200" width="350" height="38" rx="8" class="k-db"/>
    <text x="28" y="224" class="tl">Regulations search</text>
    <text x="200" y="224" class="ta">built</text>

    <rect x="385" y="200" width="350" height="38" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="399" y="224" class="tl">Architect checkpoints</text>
    <text x="585" y="224" class="tw">prompt-only</text>

    <rect x="756" y="200" width="350" height="38" rx="8" class="k-mcp"/>
    <text x="770" y="224" class="tl">Evals</text>
    <text x="840" y="224" class="tx">scene checks only</text>
  </svg>
</figure>
<p class="cap"><b>Bottom line:</b> The business case is won or lost on <b>planning limits</b>, <b>brief &amp; area validation</b>, and <b>office-ready hand-off</b> (IFC, Rhino, Revit) — chat refinement only pays off once those exist.</p>
<a class="more" href="gap.html#harness">The plan in detail →</a>`,
});
