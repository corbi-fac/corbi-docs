window.CorbiDeck.registerSlide({
  className: 'slide hero-slide',
  html: `
<div class="eyebrow">3 / 3 · Guardrails &amp; Evals</div>
<h2>Guardrails and Evals</h2>
<figure class="fig hero">
  <svg viewBox="0 0 1160 390" role="img" aria-label="Guardrails, sensors, and evals across Corbi's five stages. Stage 1, Read brief and site: Guardrails include MCP service availability gating, missing planning limits. Sensors include OSM and regs RAG lookup, missing brief schedule parser. Evals include discuss-mode evals and opt-in brief evals. Stage 2, Build and check model: Guardrails include 100-step cap and Blender API error hints, missing brief and site bounds. Sensors include tag, mesh, and building checks plus camera self-reflection, missing area and brief sensors. Evals include offline snapshot evals, missing visual quality evals. Stage 3, Edit in chat: Guardrails include read-only discuss mode, scoped edit target guard, and out-of-target diff check. Sensors include verify-before-save loop (up to 3 fix rounds) and worker evaluator (1 revision). Evals include follow-up edit evals, missing speed and cost evals. Stage 4, Materials and look: missing enforced look gate and visual quality evals. Stage 5, Plans and export: versioned .blend saves, missing CAD/BIM export checks.">
    <defs>
      <marker id="g-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="g-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
    </defs>

    <!-- Stage 1 -->
    <rect x="14" y="42" width="214" height="296" rx="10" fill="rgba(234, 179, 8, 0.14)" stroke="rgba(202, 138, 4, 0.65)" stroke-width="1.4"/>
    <text x="121" y="68" text-anchor="middle" class="th">1. Read brief &amp; site</text>

    <text x="26" y="96" class="tl">Guardrails</text>
    <text x="26" y="116" class="ta">✅ MCP availability gate</text>
    <text x="26" y="134" class="ts">❌ Planning limits</text>

    <text x="26" y="166" class="tl">Sensors</text>
    <text x="26" y="186" class="ta">✅ Building regs RAG</text>
    <text x="26" y="204" class="ta">✅ OSM site footprints</text>
    <text x="26" y="222" class="ts">❌ Brief schedule check</text>

    <text x="26" y="254" class="tl">Evals</text>
    <text x="26" y="274" class="ta">✅ Discuss-mode evals</text>
    <text x="26" y="292" class="ta">✅ Opt-in brief evals</text>
    <text x="26" y="310" class="ts">❌ CI brief benchmarks</text>

    <!-- Stage 2 -->
    <rect x="246" y="42" width="224" height="296" rx="10" fill="rgba(234, 179, 8, 0.14)" stroke="rgba(202, 138, 4, 0.65)" stroke-width="1.4"/>
    <text x="358" y="68" text-anchor="middle" class="th">2. Build &amp; check model</text>

    <text x="258" y="96" class="tl">Guardrails</text>
    <text x="258" y="116" class="ta">✅ 100-step budget cap</text>
    <text x="258" y="134" class="ta">✅ Blender API error hints</text>
    <text x="258" y="152" class="ts">❌ Brief / site bounds</text>

    <text x="258" y="182" class="tl">Sensors</text>
    <text x="258" y="202" class="ta">✅ Tag, mesh &amp; building</text>
    <text x="258" y="220" class="ta">✅ Camera self-reflection</text>
    <text x="258" y="238" class="ts">❌ Area &amp; brief sensors</text>

    <text x="258" y="268" class="tl">Evals</text>
    <text x="258" y="288" class="ta">✅ Offline snapshot evals</text>
    <text x="258" y="306" class="ts">❌ Visual quality evals</text>

    <!-- Stage 3 -->
    <rect x="488" y="42" width="224" height="296" rx="10" class="k-db"/>
    <text x="600" y="68" text-anchor="middle" class="th">3. Edit in chat</text>

    <text x="500" y="96" class="tl">Guardrails</text>
    <text x="500" y="116" class="ta">✅ Read-only discuss mode</text>
    <text x="500" y="134" class="ta">✅ Scoped edit target guard</text>
    <text x="500" y="152" class="ta">✅ Out-of-target diff check</text>

    <text x="500" y="182" class="tl">Sensors</text>
    <text x="500" y="202" class="ta">✅ Verify loop (≤3 fixes)</text>
    <text x="500" y="220" class="ta">✅ Worker eval (1 revision)</text>

    <text x="500" y="252" class="tl">Evals</text>
    <text x="500" y="272" class="ta">✅ Follow-up edit evals</text>
    <text x="500" y="290" class="ts">❌ Speed &amp; cost evals</text>

    <!-- Arrows between stages -->
    <line x1="228" y1="190" x2="244" y2="190" class="e" marker-end="url(#g-a)"/>
    <line x1="470" y1="190" x2="486" y2="190" class="e" marker-end="url(#g-a)"/>
    <line x1="712" y1="190" x2="750" y2="190" class="e" marker-end="url(#g-a)"/>
    <line x1="944" y1="190" x2="982" y2="190" class="e" marker-end="url(#g-a)"/>

    <path d="M600 42 V22 H358 V40" class="e-a" marker-end="url(#g-h)"/>
    <text x="479" y="15" text-anchor="middle" class="ta">verify sensor loop: rebuild &amp; recheck (≤3×)</text>

    <!-- Gate 1 -->
    <line x1="732" y1="42" x2="732" y2="346" stroke="var(--accent)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="732" y="364" text-anchor="middle" class="ta">approve shape gate</text>
    <text x="732" y="380" text-anchor="middle" class="ts">❌ enforce in harness</text>

    <!-- Stage 4 -->
    <rect x="752" y="42" width="192" height="296" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="848" y="68" text-anchor="middle" class="th">4. Materials &amp; look</text>

    <text x="764" y="96" class="tl">Guardrails</text>
    <text x="764" y="116" class="ts">❌ Façade &amp; style stage</text>

    <text x="764" y="148" class="tl">Sensors</text>
    <text x="764" y="168" class="ta">✅ Camera self-reflection</text>
    <text x="764" y="186" class="ts">❌ Lighting &amp; contrast</text>

    <text x="764" y="218" class="tl">Evals</text>
    <text x="764" y="238" class="ts">❌ Visual quality evals</text>

    <!-- Gate 2 -->
    <line x1="964" y1="42" x2="964" y2="346" stroke="var(--accent)" stroke-opacity=".7" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="964" y="364" text-anchor="middle" class="ta">approve look gate</text>
    <text x="964" y="380" text-anchor="middle" class="ts">❌ enforce in harness</text>

    <!-- Stage 5 -->
    <rect x="984" y="42" width="162" height="296" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="1065" y="68" text-anchor="middle" class="th">5. Plans &amp; export</text>

    <text x="996" y="96" class="tl">Guardrails</text>
    <text x="996" y="116" class="ta">✅ Versioned .blend</text>
    <text x="996" y="134" class="ts">❌ CAD / BIM export</text>

    <text x="996" y="166" class="tl">Sensors</text>
    <text x="996" y="186" class="ts">❌ Plan &amp; IFC checks</text>

    <text x="996" y="218" class="tl">Evals</text>
    <text x="996" y="238" class="ts">❌ Hand-off evals</text>
  </svg>
</figure>
<p class="cap"><b>Honest split:</b> Most runtime checks (tag, mesh, building checks, camera renders, worker check) are <b>sensors</b> feeding back into the loop; our true <b>evals</b> are the offline snapshot, follow-up, discuss, and opt-in brief test suites.</p>
<a class="more" href="gap.html#harness">The plan in detail →</a>`,
});
