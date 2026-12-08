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
<h3 style="margin:0;">Features and future scope</h3>
<figure class="fig">
  <svg viewBox="0 0 1120 205" role="img" aria-label="Features and future scope flow. 1. Read brief and site: Web, OSM and PDF tools; Building regs RAG; next: Planning policy RAG. 2. Build and check model: Blender and camera tools; Harness mesh sensors; next: Brief and area sensors. 3. Edit in chat: Harness check loop; Subagent workers; next: Parallel option subagents. Gate: approve shape gate, next: enforce in harness. 4. Materials and look: Massing material tools; next: Facade and style subagent, Visual quality evals. Gate: approve look gate, next: enforce in harness. 5. Plans and export: .blend scene tools; next: Floor plan subagent, CAD/BIM export tools.">
    <defs><marker id="g-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker></defs>

    <rect x="14" y="42" width="192" height="122" rx="8" fill="rgba(234, 179, 8, 0.14)" stroke="rgba(202, 138, 4, 0.65)" stroke-width="1.3"/>
    <text x="110" y="64" text-anchor="middle" class="th">1. Read brief &amp; site</text>
    <text x="24" y="88" class="ta"><tspan font-size="13">✅</tspan> Web, OSM &amp; PDF tools</text>
    <text x="24" y="108" class="ta"><tspan font-size="13">✅</tspan> Building regs RAG</text>
    <text x="24" y="134" class="ts"><tspan font-size="13">➡️</tspan> Planning policy RAG</text>

    <rect x="224" y="42" width="196" height="122" rx="8" fill="rgba(234, 179, 8, 0.14)" stroke="rgba(202, 138, 4, 0.65)" stroke-width="1.3"/>
    <text x="322" y="64" text-anchor="middle" class="th">2. Build &amp; check model</text>
    <text x="234" y="88" class="ta"><tspan font-size="13">✅</tspan> Blender &amp; camera tools</text>
    <text x="234" y="108" class="ta"><tspan font-size="13">✅</tspan> Harness mesh sensors</text>
    <text x="234" y="134" class="ts"><tspan font-size="13">➡️</tspan> Brief &amp; area sensors</text>

    <rect x="438" y="42" width="184" height="122" rx="8" class="k-db"/>
    <text x="530" y="64" text-anchor="middle" class="th">3. Edit in chat</text>
    <text x="448" y="88" class="ta"><tspan font-size="13">✅</tspan> Harness check loop</text>
    <text x="448" y="108" class="ta"><tspan font-size="13">✅</tspan> Subagent workers</text>
    <text x="448" y="134" class="ts"><tspan font-size="13">➡️</tspan> Parallel option subagents</text>

    <line x1="206" y1="102" x2="222" y2="102" class="e" marker-end="url(#g-a)"/>
    <line x1="420" y1="102" x2="436" y2="102" class="e" marker-end="url(#g-a)"/>
    <line x1="622" y1="102" x2="658" y2="102" class="e" marker-end="url(#g-a)"/>
    <line x1="842" y1="102" x2="878" y2="102" class="e" marker-end="url(#g-a)"/>

    <path d="M530 42 V22 H322 V40" class="e-a" marker-end="url(#g-a)"/>
    <text x="426" y="15" text-anchor="middle" class="ta">"lower B by 2 floors" → rebuild &amp; recheck</text>

    <line x1="640" y1="42" x2="640" y2="174" stroke="var(--accent)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="640" y="188" text-anchor="middle" class="ta">approve shape gate</text>
    <text x="640" y="201" text-anchor="middle" class="ts">→ enforce in harness</text>

    <rect x="660" y="42" width="182" height="122" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="751" y="64" text-anchor="middle" class="th">4. Materials &amp; look</text>
    <text x="670" y="88" class="ta"><tspan font-size="13">✅</tspan> Massing material tools</text>
    <text x="670" y="114" class="ts"><tspan font-size="13">➡️</tspan> Façade &amp; style subagent</text>
    <text x="670" y="134" class="ts"><tspan font-size="13">➡️</tspan> Visual quality evals</text>

    <line x1="860" y1="42" x2="860" y2="174" stroke="var(--accent)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="860" y="188" text-anchor="middle" class="ta">approve look gate</text>
    <text x="860" y="201" text-anchor="middle" class="ts">→ enforce in harness</text>

    <rect x="880" y="42" width="226" height="122" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="993" y="64" text-anchor="middle" class="th">5. Plans &amp; export</text>
    <text x="890" y="88" class="ta"><tspan font-size="13">✅</tspan> .blend scene tools</text>
    <text x="890" y="114" class="ts"><tspan font-size="13">➡️</tspan> Floor plan subagent</text>
    <text x="890" y="134" class="ts"><tspan font-size="13">➡️</tspan> CAD / BIM export tools</text>
  </svg>
</figure>
<a class="more" href="gap.html#harness">The plan in detail →</a>`,
});
