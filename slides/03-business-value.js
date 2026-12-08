window.CorbiDeck.registerSlide({
  className: 'slide hero-slide',
  html: `
<div class="eyebrow">3 / 3 · Guardrails &amp; Evals</div>
<h2>Guardrails and Evals</h2>
<figure class="fig hero">
  <svg viewBox="0 0 1200 455" role="img" aria-label="Guides, guardrails, sensors, and evals across Corbi's five stages. Stage 1, Read brief and site: Guides include Building regs RAG and OSM site footprints, missing Planning policy RAG; Guardrails include MCP availability gate and read-only discuss mode; Sensors missing brief schedule check; Evals include discuss-mode and opt-in brief evals, missing CI brief benchmarks. Stage 2, Build and check model: Guides include tagging and edit rules and scene outline in prompt; Guardrails include 100-step budget cap, missing brief and site bounds; Sensors include tag, mesh and building checks, camera self-reflection, and Blender API error hints, missing area and brief sensors; Evals include offline snapshot evals, missing visual quality evals. Stage 3, Edit in chat: Guides include scoped edit instructions; Guardrails include read-only discuss mode (blocks edits and saves), scoped worker guard (only move/delete matched objects), and out-of-target diff check (flags unrequested edits); Sensors include verify loop (up to 3 fixes) and worker eval (1 revision); Evals include follow-up edit evals, missing speed and cost evals. Stage 4, Materials and look: Guides include early lighting and contrast note, missing facade and style guide; Guardrails missing enforced shape/look gates; Sensors include camera self-reflection, missing lighting and contrast check; Evals missing visual quality evals. Stage 5, Plans and export: Guides missing floor plan and BIM guide; Guardrails include versioned .blend saves, missing CAD/BIM export; Sensors missing plan and IFC checks; Evals missing hand-off evals.">
    <defs>
      <marker id="g-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="g-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
    </defs>

    <!-- Stage 1 -->
    <rect x="14" y="42" width="220" height="360" rx="10" fill="rgba(234, 179, 8, 0.14)" stroke="rgba(202, 138, 4, 0.65)" stroke-width="1.4"/>
    <text x="124" y="68" text-anchor="middle" class="th">1. Read brief &amp; site</text>

    <text x="26" y="94" class="tl">Guides</text>
    <text x="26" y="112" class="ta">✅ Building regs RAG</text>
    <text x="26" y="128" class="ta">✅ OSM site footprints</text>
    <text x="26" y="144" class="ts">❌ Planning policy RAG</text>

    <text x="26" y="172" class="tl">Guardrails</text>
    <text x="26" y="190" class="ta">✅ MCP availability gate</text>
    <text x="26" y="206" class="ta">✅ Read-only discuss mode</text>

    <text x="26" y="234" class="tl">Sensors</text>
    <text x="26" y="252" class="ts">❌ Brief schedule check</text>

    <text x="26" y="280" class="tl">Evals</text>
    <text x="26" y="298" class="ta">✅ Discuss-mode evals</text>
    <text x="26" y="314" class="ta">✅ Opt-in brief evals</text>
    <text x="26" y="330" class="ts">❌ CI brief benchmarks</text>

    <!-- Stage 2 -->
    <rect x="250" y="42" width="230" height="360" rx="10" fill="rgba(234, 179, 8, 0.14)" stroke="rgba(202, 138, 4, 0.65)" stroke-width="1.4"/>
    <text x="365" y="68" text-anchor="middle" class="th">2. Build &amp; check model</text>

    <text x="262" y="94" class="tl">Guides</text>
    <text x="262" y="112" class="ta">✅ Tagging &amp; edit rules</text>
    <text x="262" y="128" class="ta">✅ Scene outline in prompt</text>

    <text x="262" y="156" class="tl">Guardrails</text>
    <text x="262" y="174" class="ta">✅ 100-step budget cap</text>
    <text x="262" y="190" class="ts">❌ Brief / site hard bounds</text>

    <text x="262" y="218" class="tl">Sensors</text>
    <text x="262" y="236" class="ta">✅ Tag, mesh &amp; building</text>
    <text x="262" y="252" class="ta">✅ Camera self-reflection</text>
    <text x="262" y="268" class="ta">✅ Blender API error hints</text>
    <text x="262" y="284" class="ts">❌ Area &amp; site envelope</text>

    <text x="262" y="312" class="tl">Evals</text>
    <text x="262" y="330" class="ta">✅ Offline snapshot evals</text>
    <text x="262" y="346" class="ts">❌ Visual quality evals</text>

    <!-- Stage 3 -->
    <rect x="496" y="42" width="254" height="360" rx="10" class="k-db"/>
    <text x="623" y="68" text-anchor="middle" class="th">3. Edit in chat</text>

    <text x="508" y="94" class="tl">Guides</text>
    <text x="508" y="112" class="ta">✅ Scoped edit rules (no rebuild)</text>

    <text x="508" y="140" class="tl">Guardrails</text>
    <text x="508" y="158" class="ta">✅ Read-only discuss mode</text>
    <text x="524" y="172" class="tx">blocks all edits &amp; saves in chat</text>
    <text x="508" y="190" class="ta">✅ Scoped worker guard</text>
    <text x="524" y="204" class="tx">only move/delete matched objects</text>
    <text x="508" y="222" class="ta">✅ Out-of-target diff check</text>
    <text x="524" y="236" class="tx">flags unrequested object changes</text>

    <text x="508" y="264" class="tl">Sensors</text>
    <text x="508" y="282" class="ta">✅ Verify loop (≤3 fixes)</text>
    <text x="508" y="298" class="ta">✅ Worker eval (1 revision)</text>

    <text x="508" y="326" class="tl">Evals</text>
    <text x="508" y="344" class="ta">✅ Follow-up edit evals</text>
    <text x="508" y="360" class="ts">❌ Speed &amp; cost evals</text>

    <!-- Arrows between stages -->
    <line x1="234" y1="222" x2="248" y2="222" class="e" marker-end="url(#g-a)"/>
    <line x1="480" y1="222" x2="494" y2="222" class="e" marker-end="url(#g-a)"/>
    <line x1="750" y1="222" x2="780" y2="222" class="e" marker-end="url(#g-a)"/>
    <line x1="976" y1="222" x2="1006" y2="222" class="e" marker-end="url(#g-a)"/>

    <path d="M623 42 V22 H365 V40" class="e-a" marker-end="url(#g-h)"/>
    <text x="494" y="15" text-anchor="middle" class="ta">verify sensor loop: rebuild &amp; recheck (≤3×)</text>

    <!-- Gate 1 -->
    <line x1="766" y1="42" x2="766" y2="408" stroke="var(--accent)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="766" y="424" text-anchor="middle" class="ta">approve shape gate</text>
    <text x="766" y="440" text-anchor="middle" class="ts">❌ enforce in harness</text>

    <!-- Stage 4 -->
    <rect x="782" y="42" width="194" height="360" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="879" y="68" text-anchor="middle" class="th">4. Materials &amp; look</text>

    <text x="794" y="94" class="tl">Guides</text>
    <text x="794" y="112" class="ta">✅ Early lighting note</text>
    <text x="794" y="128" class="ts">❌ Façade &amp; style guide</text>

    <text x="794" y="156" class="tl">Guardrails</text>
    <text x="794" y="174" class="ts">❌ Enforced gates</text>

    <text x="794" y="202" class="tl">Sensors</text>
    <text x="794" y="220" class="ta">✅ Camera self-reflection</text>
    <text x="794" y="236" class="ts">❌ Lighting &amp; contrast</text>

    <text x="794" y="264" class="tl">Evals</text>
    <text x="794" y="282" class="ts">❌ Visual quality evals</text>

    <!-- Gate 2 -->
    <line x1="992" y1="42" x2="992" y2="408" stroke="var(--accent)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="992" y="424" text-anchor="middle" class="ta">approve look gate</text>
    <text x="992" y="440" text-anchor="middle" class="ts">❌ enforce in harness</text>

    <!-- Stage 5 -->
    <rect x="1008" y="42" width="178" height="360" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="1097" y="68" text-anchor="middle" class="th">5. Plans &amp; export</text>

    <text x="1020" y="94" class="tl">Guides</text>
    <text x="1020" y="112" class="ts">❌ Floor plan &amp; BIM</text>

    <text x="1020" y="140" class="tl">Guardrails</text>
    <text x="1020" y="158" class="ta">✅ Versioned .blend</text>
    <text x="1020" y="174" class="ts">❌ CAD / BIM export</text>

    <text x="1020" y="202" class="tl">Sensors</text>
    <text x="1020" y="220" class="ts">❌ Plan &amp; IFC checks</text>

    <text x="1020" y="248" class="tl">Evals</text>
    <text x="1020" y="266" class="ts">❌ Hand-off evals</text>
  </svg>
</figure>
<a class="more" href="gap.html#harness">The plan in detail →</a>`,
});
