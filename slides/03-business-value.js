window.CorbiDeck.registerSlide({
  className: 'slide',
  html: `
<div class="eyebrow">3 / 3 · Business value</div>
<h2>The business case</h2>
<div class="grid3">
  <div class="card"><h3>The case</h3><p>Corbi helps with the days spent reading the brief, finding the location and its limits, and testing massing (prototypes) by hand.</p></div>
  <div class="card"><h3>What a run costs</h3><table class="costs"><tr><td>Prompt</td><td>~$28</td></tr><tr><td>Image</td><td>~$36</td></tr><tr><td>PDF brief</td><td>~$40</td></tr></table><p class="muted" style="margin-top:6px">to a Blender model on Opus 5.5</p></div>
  <div class="card"><h3>Closing the gap</h3><ul><li>brief requirements as typed state</li><li>stage the questions: massing, approach, detail (prompt only today)</li><li>area, site and envelope checks in the fix loop</li><li>options built by parallel workers</li><li>Jev for the calls code can't make</li><li>evals on six real briefs</li></ul></div>
</div>
<figure class="fig">
  <svg viewBox="0 0 1258 390" role="img" aria-label="The brief-to-massing loop in nine steps grouped into three stages, with their status. Stage 1, massing: read the brief, partly built; site and context, partly built; planning limits, not started; massing options, partly built; validate against the brief, partly built; refine in chat, built. The architect approves the massing before stage 2. Stage 2, approach: materials, façade and architectural language, not started. The architect agrees the approach before stage 3. Stage 3, detailing: typical plans, light and adjacency, not started; hand off as BIM, not started. The two approvals are asked for in the prompt only; nothing in the code enforces them. Under the steps, the pieces that serve every step: building regulations search is built, architect checkpoints are not started, and evals are partly built.">
    <defs><marker id="g-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker></defs>

    <rect x="16" y="40" width="122" height="96" rx="8" class="k-mcp"/>
    <text x="77" y="64" text-anchor="middle" class="th">1 Read brief</text>
    <text x="28" y="86" class="tx">PDF attached,</text>
    <text x="28" y="100" class="tx">read as text</text>
    <text x="28" y="122" class="tw">no schedule out</text>

    <rect x="154" y="40" width="122" height="96" rx="8" class="k-mcp"/>
    <text x="215" y="64" text-anchor="middle" class="th">2 Site</text>
    <text x="166" y="86" class="tx">geocode + OSM</text>
    <text x="166" y="100" class="tx">footprints</text>
    <text x="166" y="122" class="tw">no boundary</text>

    <rect x="292" y="40" width="122" height="96" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="353" y="64" text-anchor="middle" class="th">3 Planning</text>
    <text x="304" y="86" class="tx">limits, policy,</text>
    <text x="304" y="100" class="tx">constraints</text>
    <text x="304" y="122" class="tw">nothing yet</text>

    <rect x="430" y="40" width="122" height="96" rx="8" class="k-mcp"/>
    <text x="491" y="64" text-anchor="middle" class="th">4 Massing</text>
    <text x="442" y="86" class="tx">LLM writes bpy,</text>
    <text x="442" y="100" class="tx">tagged objects</text>
    <text x="442" y="122" class="tw">no area figures</text>

    <rect x="568" y="40" width="122" height="96" rx="8" class="k-mcp"/>
    <text x="629" y="64" text-anchor="middle" class="th">5 Validate</text>
    <text x="580" y="86" class="tx">mesh, tag and</text>
    <text x="580" y="100" class="tx">building checks</text>
    <text x="580" y="122" class="tw">not vs the brief</text>

    <rect x="706" y="40" width="122" height="96" rx="8" class="k-db"/>
    <text x="767" y="64" text-anchor="middle" class="th">6 Refine</text>
    <text x="718" y="86" class="tx">targeted edits,</text>
    <text x="718" y="100" class="tx">workers, checks</text>
    <text x="718" y="122" class="ta">works today</text>

    <rect x="844" y="40" width="122" height="96" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="905" y="64" text-anchor="middle" class="th">7 Approach</text>
    <text x="856" y="86" class="tx">materials,</text>
    <text x="856" y="100" class="tx">façade, language</text>
    <text x="856" y="122" class="tw">nothing yet</text>

    <rect x="982" y="40" width="122" height="96" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="1043" y="64" text-anchor="middle" class="th">8 Detail</text>
    <text x="994" y="86" class="tx">typical plans,</text>
    <text x="994" y="100" class="tx">adjacency, light</text>
    <text x="994" y="122" class="tw">nothing yet</text>

    <rect x="1120" y="40" width="122" height="96" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="1181" y="64" text-anchor="middle" class="th">9 Hand off</text>
    <text x="1132" y="86" class="tx">IFC, Rhino, Revit</text>
    <text x="1132" y="100" class="tx">only .blend now</text>
    <text x="1132" y="122" class="tw">nothing yet</text>

    <line x1="138" y1="88" x2="152" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="276" y1="88" x2="290" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="414" y1="88" x2="428" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="552" y1="88" x2="566" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="690" y1="88" x2="704" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="828" y1="88" x2="842" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="966" y1="88" x2="980" y2="88" class="e" marker-end="url(#g-a)"/>
    <line x1="1104" y1="88" x2="1118" y2="88" class="e" marker-end="url(#g-a)"/>
    <path d="M767 40 V20 H491 V38" class="e-a" marker-end="url(#g-a)"/>
    <text x="629" y="15" text-anchor="middle" class="ta">"make B two storeys lower" → rebuild, recheck</text>

    <path d="M16 150 V156 H828 V150" class="e-m"/>
    <text x="422" y="176" text-anchor="middle" class="th">Stage 1</text>
    <text x="422" y="192" text-anchor="middle" class="tx">Massing: questions about massing only</text>
    <path d="M844 150 V156 H966 V150" class="e-m"/>
    <text x="905" y="176" text-anchor="middle" class="th">Stage 2</text>
    <text x="905" y="192" text-anchor="middle" class="tx">Approach</text>
    <path d="M982 150 V156 H1242 V150" class="e-m"/>
    <text x="1112" y="176" text-anchor="middle" class="th">Stage 3</text>
    <text x="1112" y="192" text-anchor="middle" class="tx">Detailing</text>

    <line x1="836" y1="144" x2="836" y2="204" stroke="var(--mcp)" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="836" y="220" text-anchor="middle" class="tl" style="fill:var(--mcp)">approve massing</text>
    <line x1="974" y1="144" x2="974" y2="204" stroke="var(--mcp)" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="974" y="220" text-anchor="middle" class="tl" style="fill:var(--mcp)">agree approach</text>

    <text x="16" y="256" class="th">Under every step</text>
    <rect x="16" y="268" width="398" height="56" rx="8" class="k-db"/>
    <text x="30" y="290" class="tl">Regulations search</text>
    <text x="30" y="308" class="tx">Approved Documents, space standards, cited</text>
    <rect x="430" y="268" width="398" height="56" rx="8" class="box" style="stroke-dasharray:5 4"/>
    <text x="444" y="290" class="tl">Architect checkpoints</text>
    <text x="444" y="308" class="tx">stage the questions; prompt only today</text>
    <rect x="844" y="268" width="398" height="56" rx="8" class="k-mcp"/>
    <text x="858" y="290" class="tl">Evals</text>
    <text x="858" y="308" class="tx">scene checks scored; no brief or time evals</text>

    <text x="16" y="362" class="tx">The business case is won or lost on steps 3, 4, 5 and 9: an architect needs the numbers to be right against the brief and the planning</text>
    <text x="16" y="378" class="tx">limits, and needs the result in a tool the office already uses. Step 6, the part that works best today, only pays off once those exist.</text>
  </svg>
</figure>
<a class="more" href="gap.html#harness">The plan in detail →</a>`,
});
