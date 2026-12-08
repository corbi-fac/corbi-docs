window.CorbiDeck.registerSlide({
  className: 'slide',
  html: `
<div class="eyebrow">Backup · Delegation</div>
<h2>A lead, workers, and code that checks them</h2>
<figure class="fig">
  <svg viewBox="0 0 1100 400" role="img" aria-label="The lead's call_llm makes one delegate call. handle_tool runs prepare_batch, which checks the call is alone, validates the assignments, keeps the run to six workers and reserves disjoint scene scopes; a failure comes back to the lead as an error tool result. A valid batch goes to dispatch, which sends one job per assignment to a worker subgraph. Inside it attempt asks a fresh model with no tools, and evaluate checks the reply in code. A failed check goes back to attempt once with the finding; a pass is accepted and a second failure is unresolved. join_workers releases the scopes and returns one delegate tool result with every report in assignment order; after scene edits the run measures the scene first. Every status change is streamed to the browser as a worker-progress event.">
    <defs>
      <marker id="w-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="w-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
      <marker id="w-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-m"/></marker>
    </defs>

    <!-- lead -->
    <rect x="20" y="150" width="110" height="60" rx="8" class="k-h" style="stroke-width:2.4"/>
    <text x="75" y="176" text-anchor="middle" class="tl">call_llm</text>
    <text x="75" y="194" text-anchor="middle" class="tx">the lead</text>
    <line x1="130" y1="170" x2="188" y2="170" class="e" marker-end="url(#w-a)"/>
    <text x="159" y="163" text-anchor="middle" class="tx">delegate</text>

    <!-- prepare -->
    <rect x="190" y="130" width="180" height="100" rx="8" class="k-mcp"/>
    <text x="280" y="152" text-anchor="middle" class="tl">handle_tool</text>
    <text x="204" y="172" class="tx">prepare_batch:</text>
    <text x="204" y="187" class="tx">· the only call this turn</text>
    <text x="204" y="201" class="tx">· schema · ≤6 per run</text>
    <text x="204" y="215" class="tx">· scopes disjoint, reserved</text>
    <path d="M280 230 V262 H110 V212" class="e-m d" marker-end="url(#w-m)"/>
    <text x="195" y="256" text-anchor="middle" class="tx">invalid: error tool result</text>

    <line x1="370" y1="180" x2="408" y2="180" class="e" marker-end="url(#w-a)"/>
    <rect x="410" y="150" width="110" height="60" rx="8" class="k-h"/>
    <text x="465" y="176" text-anchor="middle" class="tl">dispatch</text>
    <text x="465" y="194" text-anchor="middle" class="tx">status: queued</text>
    <line x1="520" y1="180" x2="578" y2="180" class="e" marker-end="url(#w-a)"/>
    <text x="549" y="173" text-anchor="middle" class="tx">Send</text>

    <!-- worker subgraph -->
    <rect x="592" y="32" width="380" height="296" rx="12" class="hframe" style="opacity:.5"/>
    <rect x="586" y="38" width="380" height="296" rx="12" class="hframe" style="opacity:.75"/>
    <rect x="580" y="44" width="380" height="296" rx="12" class="hframe"/>
    <text x="596" y="66" class="th">worker subgraph</text>
    <text x="728" y="66" class="tx">one per assignment · ≤3 at once</text>

    <rect x="600" y="150" width="140" height="60" rx="8" class="k-llm"/>
    <text x="670" y="176" text-anchor="middle" class="tl">attempt</text>
    <text x="670" y="194" text-anchor="middle" class="tx">status: working</text>
    <text x="600" y="96" class="tx">a fresh model, no tools</text>
    <text x="600" y="110" class="tx">its instructions + one JSON</text>
    <text x="600" y="124" class="tx">context: objective, source…</text>

    <line x1="740" y1="166" x2="798" y2="166" class="e" marker-end="url(#w-a)"/>
    <text x="769" y="159" text-anchor="middle" class="tx">reply</text>
    <rect x="800" y="150" width="140" height="60" rx="8" class="k-h" style="stroke-width:2.4"/>
    <text x="870" y="176" text-anchor="middle" class="tl">evaluate</text>
    <text x="870" y="194" text-anchor="middle" class="tx">status: checking</text>
    <text x="800" y="96" class="ta">checked in code</text>
    <text x="800" y="110" class="tx">quote: found verbatim?</text>
    <text x="800" y="124" class="tx">edits: Blender verified?</text>
    <line x1="800" y1="196" x2="742" y2="196" class="e-a" marker-end="url(#w-h)"/>
    <text x="769" y="226" text-anchor="middle" class="ta" style="font-size:10.5px">finding → revise, ≤1×</text>

    <path d="M810 210 V240 H700 V268" class="e" marker-end="url(#w-a)"/>
    <rect x="600" y="270" width="140" height="44" rx="8" class="box" style="stroke:var(--warn)"/>
    <text x="670" y="290" text-anchor="middle" class="tl">unresolved</text>
    <text x="670" y="305" text-anchor="middle" class="tx">failed twice, or errored</text>
    <text x="706" y="258" class="tx">fails again</text>
    <line x1="900" y1="210" x2="900" y2="268" class="e" marker-end="url(#w-a)"/>
    <rect x="800" y="270" width="140" height="44" rx="8" class="k-db"/>
    <text x="870" y="290" text-anchor="middle" class="tl">accepted</text>
    <text x="870" y="305" text-anchor="middle" class="tx">result + finding</text>
    <text x="906" y="244" class="tx">pass</text>

    <!-- join -->
    <line x1="960" y1="230" x2="988" y2="230" class="e" marker-end="url(#w-a)"/>
    <rect x="990" y="200" width="100" height="60" rx="8" class="k-h"/>
    <text x="1040" y="226" text-anchor="middle" class="tl">join_</text>
    <text x="1040" y="242" text-anchor="middle" class="tl">workers</text>
    <path d="M1040 260 V370 H60 V212" class="e" marker-end="url(#w-a)"/>
    <text x="560" y="362" text-anchor="middle" class="tx">one delegate tool result: every report, in assignment order · scopes released</text>
    <text x="560" y="388" text-anchor="middle" class="ta" style="font-size:10.5px">after scene edits: check_scene first, then back to the lead</text>

    <!-- events -->
    <text x="990" y="110" class="tx">every status</text>
    <text x="990" y="124" class="tx">change streams</text>
    <text x="990" y="138" class="tx">worker-progress</text>
    <text x="990" y="152" class="tx">to the browser</text>
  </svg>
</figure>
<a class="more" href="architecture.html#delegation">Delegation in detail →</a>`,
});
