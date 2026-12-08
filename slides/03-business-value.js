window.CorbiDeck.registerSlide({
  className: 'slide hero-slide',
  html: `
<div class="eyebrow">3 / 3 · Guardrails &amp; Evals</div>
<h2>Guardrails and Evals</h2>
<figure class="fig hero">
  <svg viewBox="0 0 1240 540" role="img" aria-label="Guides, guardrails, sensors, and evals across Corbi's five stages. Stage 1, Read brief and site: Guides include Building regs RAG and OSM site footprints, missing Planning policy RAG; Guardrails include MCP availability gate and read-only discuss mode; Sensors missing area schedule check; Evals include discuss-mode and opt-in brief evals, missing CI brief benchmarks. Stage 2, Build and check model: Guides include tagging and edit rules and scene outline in prompt; Guardrails include 100-step budget cap, missing brief and site bounds; Sensors include tag, mesh and building checks, camera self-reflection, and Blender API error hints, missing area and site envelope; Evals include offline snapshot evals, missing visual quality evals. Stage 3, Edit in chat: Guides include scoped edit instructions; Guardrails include read-only discuss mode (blocks edits and saves), scoped worker guard (only move/delete matched objects), and out-of-target diff check (flags unrequested edits); Sensors include verify loop (up to 3 fixes) and worker eval (1 revision); Evals include follow-up edit evals, missing speed and cost evals. Stage 4, Materials and look: Guides include early lighting note, missing facade and style guide; Guardrails missing enforced gates; Sensors include camera self-reflection, missing lighting and contrast; Evals missing visual quality evals. Stage 5, Plans and export: Guides missing floor plan and BIM; Guardrails include versioned .blend saves, missing CAD/BIM export; Sensors missing plan and IFC checks; Evals missing hand-off evals.">
    <defs>
      <marker id="g-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="g-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
    </defs>
    <style>
      .s-th { font: 700 16px var(--display); fill: var(--ink); letter-spacing: .02em; }
      .s-tl { font: 600 13.5px var(--mono); fill: var(--draft); }
      .s-ta { font: 600 12px var(--mono); fill: var(--accent); }
      .s-ts { font: 400 12px var(--mono); fill: var(--muted); }
      .s-tx { font: 400 11px var(--mono); fill: var(--muted); }
    </style>

    <!-- Stage 1 -->
    <rect x="12" y="42" width="228" height="444" rx="10" fill="rgba(234, 179, 8, 0.14)" stroke="rgba(202, 138, 4, 0.65)" stroke-width="1.4"/>
    <text x="126" y="72" text-anchor="middle" class="s-th">1. Read brief &amp; site</text>

    <text x="26" y="106" class="s-tl">Guides</text>
    <text x="26" y="128" class="s-ta">✅ Building regs RAG</text>
    <text x="26" y="148" class="s-ta">✅ OSM site footprints</text>
    <text x="26" y="168" class="s-ts">❌ Planning policy RAG</text>

    <text x="26" y="206" class="s-tl">Guardrails</text>
    <text x="26" y="228" class="s-ta">✅ MCP availability gate</text>
    <text x="26" y="248" class="s-ta">✅ Read-only discuss mode</text>

    <text x="26" y="286" class="s-tl">Sensors</text>
    <text x="26" y="308" class="s-ts">❌ Area schedule check</text>

    <text x="26" y="346" class="s-tl">Evals</text>
    <text x="26" y="368" class="s-ta">✅ Discuss-mode evals</text>
    <text x="26" y="388" class="s-ta">✅ Opt-in brief evals (live)</text>
    <text x="26" y="408" class="s-ts">❌ Automated brief scoring</text>

    <!-- Stage 2 -->
    <rect x="256" y="42" width="238" height="444" rx="10" fill="rgba(234, 179, 8, 0.14)" stroke="rgba(202, 138, 4, 0.65)" stroke-width="1.4"/>
    <text x="375" y="72" text-anchor="middle" class="s-th">2. Build &amp; check model</text>

    <text x="270" y="106" class="s-tl">Guides</text>
    <text x="270" y="128" class="s-ta">✅ Tagging &amp; edit rules</text>
    <text x="270" y="148" class="s-ta">✅ Scene outline in prompt</text>

    <text x="270" y="186" class="s-tl">Guardrails</text>
    <text x="270" y="208" class="s-ta">✅ 100-step budget cap</text>
    <text x="270" y="228" class="s-ts">❌ Brief / site hard bounds</text>

    <text x="270" y="266" class="s-tl">Sensors</text>
    <text x="270" y="288" class="s-ta">✅ Tag, mesh &amp; building</text>
    <text x="270" y="308" class="s-ta">✅ Camera self-reflection</text>
    <text x="270" y="328" class="s-ta">✅ Blender API error hints</text>
    <text x="270" y="348" class="s-ts">❌ Area &amp; site envelope</text>

    <text x="270" y="386" class="s-tl">Evals</text>
    <text x="270" y="408" class="s-ta">✅ Offline snapshot evals</text>
    <text x="270" y="428" class="s-ts">❌ Visual quality evals</text>

    <!-- Stage 3 -->
    <rect x="510" y="42" width="268" height="444" rx="10" class="k-db"/>
    <text x="644" y="72" text-anchor="middle" class="s-th">3. Edit in chat</text>

    <text x="524" y="106" class="s-tl">Guides</text>
    <text x="524" y="128" class="s-ta">✅ Scoped edit rules (no rebuild)</text>

    <text x="524" y="166" class="s-tl">Guardrails</text>
    <text x="524" y="188" class="s-ta">✅ Read-only discuss mode</text>
    <text x="542" y="204" class="s-tx">blocks all edits &amp; saves in chat</text>

    <text x="524" y="242" class="s-tl">Sensors</text>
    <text x="524" y="264" class="s-ta">✅ Out-of-target diff check</text>
    <text x="542" y="280" class="s-tx">flags unrequested object changes</text>
    <text x="524" y="302" class="s-ta">✅ Verify loop (≤3 fixes)</text>
    <text x="524" y="322" class="s-ta">✅ Worker output sensor (1 retry)</text>

    <text x="524" y="398" class="s-tl">Evals</text>
    <text x="524" y="420" class="s-ta">✅ Follow-up edit evals</text>
    <text x="524" y="440" class="s-ts">❌ Speed &amp; cost evals</text>

    <!-- Arrows between stages -->
    <line x1="240" y1="264" x2="254" y2="264" class="e" marker-end="url(#g-a)"/>
    <line x1="494" y1="264" x2="508" y2="264" class="e" marker-end="url(#g-a)"/>
    <line x1="778" y1="264" x2="808" y2="264" class="e" marker-end="url(#g-a)"/>
    <line x1="1010" y1="264" x2="1040" y2="264" class="e" marker-end="url(#g-a)"/>

    <path d="M644 42 V22 H375 V40" class="e-a" marker-end="url(#g-h)"/>
    <text x="510" y="15" text-anchor="middle" class="s-ta">verify sensor loop: rebuild &amp; recheck (≤3×)</text>

    <!-- Gate 1 -->
    <line x1="794" y1="42" x2="794" y2="492" stroke="var(--accent)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="794" y="512" text-anchor="middle" class="s-ta">approve shape gate</text>
    <text x="794" y="530" text-anchor="middle" class="s-ts">❌ enforce in harness</text>

    <!-- Stage 4 -->
    <rect x="810" y="42" width="200" height="444" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="910" y="72" text-anchor="middle" class="s-th">4. Materials &amp; look</text>

    <text x="824" y="106" class="s-tl">Guides</text>
    <text x="824" y="128" class="s-ta">✅ Early lighting note</text>
    <text x="824" y="148" class="s-ts">❌ Façade &amp; style guide</text>

    <text x="824" y="186" class="s-tl">Guardrails</text>
    <text x="824" y="208" class="s-ts">❌ Enforced gates</text>

    <text x="824" y="246" class="s-tl">Sensors</text>
    <text x="824" y="268" class="s-ta">✅ Camera self-reflection</text>
    <text x="824" y="288" class="s-ts">❌ Lighting &amp; contrast</text>

    <text x="824" y="326" class="s-tl">Evals</text>
    <text x="824" y="348" class="s-ts">❌ Visual quality evals</text>

    <!-- Gate 2 -->
    <line x1="1026" y1="42" x2="1026" y2="492" stroke="var(--accent)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="1026" y="512" text-anchor="middle" class="s-ta">approve look gate</text>
    <text x="1026" y="530" text-anchor="middle" class="s-ts">❌ enforce in harness</text>

    <!-- Stage 5 -->
    <rect x="1042" y="42" width="186" height="444" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="1135" y="72" text-anchor="middle" class="s-th">5. Plans &amp; export</text>

    <text x="1056" y="106" class="s-tl">Guides</text>
    <text x="1056" y="128" class="s-ts">❌ Floor plan &amp; BIM</text>

    <text x="1056" y="166" class="s-tl">Guardrails</text>
    <text x="1056" y="188" class="s-ta">✅ Versioned .blend</text>
    <text x="1056" y="208" class="s-ts">❌ CAD / BIM export</text>

    <text x="1056" y="246" class="s-tl">Sensors</text>
    <text x="1056" y="268" class="s-ts">❌ Plan &amp; IFC checks</text>

    <text x="1056" y="306" class="s-tl">Evals</text>
    <text x="1056" y="328" class="s-ts">❌ Hand-off evals</text>
  </svg>
</figure>
<div class="row" style="justify-content:space-between; align-items:center;">
  <span class="muted" style="font:500 14px var(--mono);">✅ Implemented &nbsp;·&nbsp; ❌ Planned</span>
  <a class="more" href="gap.html#harness">The plan in detail →</a>
</div>`,
});
