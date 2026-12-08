window.CorbiDeck.registerSlide({
  className: 'slide hero-slide',
  html: `
<div class="eyebrow">2 / 3 · Architecture</div>
<h2>The Harness</h2>
<figure class="fig hero">
  <svg viewBox="0 0 1220 560" role="img" aria-label="LangGraph state machine: Start run, then Gather context, which branches on the run's mode. In build mode Call LLM loops with Run tools; after a code call Run tools goes to Check scene, which runs scene sensors and returns findings to Call LLM. When Run tools has a delegate batch it goes to Dispatch, Workers, and Join workers. After delegated edits Join workers goes to Check scene. When Call LLM returns no tool calls, Verify scene runs the final sensor check and sends errors back to Call LLM for up to three rounds, then Save model, then END. If the step limit is hit, Run tools goes straight to Save model. In discuss mode Discuss LLM loops with Read tools and ends without Verify scene or Save model. After the graph returns, Persist chats saves the message history on both branches.">
    <defs>
      <marker id="h-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="h-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
    </defs>

    <!-- build row -->
    <circle cx="28" cy="59" r="11" class="k-ink"/>
    <text x="28" y="92" text-anchor="middle" class="tx">START</text>
    <line x1="39" y1="59" x2="62" y2="59" class="e" marker-end="url(#h-a)"/>
    <rect x="64" y="24" width="150" height="70" rx="10" class="k-h"/>
    <text x="139" y="53" text-anchor="middle" class="th">Start run</text>
    <text x="139" y="73" text-anchor="middle" class="tx">Init run &amp; stream</text>

    <line x1="214" y1="59" x2="252" y2="59" class="e" marker-end="url(#h-a)"/>
    <rect x="254" y="24" width="165" height="70" rx="10" class="k-h"/>
    <text x="336" y="53" text-anchor="middle" class="th">Gather context</text>
    <text x="336" y="73" text-anchor="middle" class="tx">Chats, tools &amp; outline</text>

    <line x1="419" y1="59" x2="466" y2="59" class="e" marker-end="url(#h-a)"/>
    <text x="442" y="50" text-anchor="middle" class="ta">build</text>
    <rect x="468" y="24" width="160" height="70" rx="10" class="k-h"/>
    <text x="548" y="53" text-anchor="middle" class="th">Call LLM</text>
    <text x="548" y="73" text-anchor="middle" class="tx">Plan or reply</text>

    <line x1="628" y1="45" x2="722" y2="45" class="e" marker-end="url(#h-a)"/>
    <text x="675" y="37" text-anchor="middle" class="tx">no tool calls</text>
    <line x1="724" y1="75" x2="630" y2="75" class="e-a" marker-end="url(#h-h)"/>
    <text x="675" y="94" text-anchor="middle" class="ta">fix errors ≤3×</text>

    <rect x="724" y="24" width="160" height="70" rx="10" class="k-h" style="stroke-width:2.4"/>
    <text x="804" y="53" text-anchor="middle" class="th">Verify scene</text>
    <text x="804" y="73" text-anchor="middle" class="tx">Final sensor check</text>

    <line x1="884" y1="59" x2="962" y2="59" class="e" marker-end="url(#h-a)"/>
    <text x="923" y="50" text-anchor="middle" class="tx">passed / 3×</text>
    <rect x="964" y="24" width="160" height="70" rx="10" class="k-h" style="stroke-width:2.4"/>
    <text x="1044" y="53" text-anchor="middle" class="th">Save model</text>
    <text x="1044" y="73" text-anchor="middle" class="tx">Write .blend file</text>

    <line x1="1124" y1="59" x2="1166" y2="59" class="e" marker-end="url(#h-a)"/>
    <circle cx="1180" cy="59" r="11" class="box" style="stroke:var(--ink);stroke-width:2"/><circle cx="1180" cy="59" r="5" class="k-ink"/>
    <text x="1180" y="92" text-anchor="middle" class="tx">END</text>

    <!-- tool row -->
    <rect x="468" y="164" width="160" height="70" rx="10" class="k-mcp"/>
    <text x="548" y="193" text-anchor="middle" class="th">Run tools</text>
    <text x="548" y="213" text-anchor="middle" class="tx">Execute tool calls</text>

    <line x1="505" y1="94" x2="505" y2="162" class="e" marker-end="url(#h-a)"/>
    <text x="496" y="148" text-anchor="end" class="tx">tool calls</text>
    <line x1="548" y1="164" x2="548" y2="96" class="e" marker-end="url(#h-a)"/>
    <text x="556" y="128" class="tx">results</text>

    <path d="M548 234 V264 H1044 V96" class="e-a d" marker-end="url(#h-h)"/>
    <text x="820" y="256" class="ta">step limit</text>

    <line x1="628" y1="199" x2="722" y2="199" class="e" marker-end="url(#h-a)"/>
    <text x="675" y="190" text-anchor="middle" class="tx">ran code</text>
    <rect x="724" y="164" width="160" height="70" rx="10" class="k-h"/>
    <text x="804" y="193" text-anchor="middle" class="th">Check scene</text>
    <text x="804" y="213" text-anchor="middle" class="tx">Run scene sensors</text>
    <path d="M750 164 V142 H600 V96" class="e" marker-end="url(#h-a)"/>
    <text x="608" y="136" class="tx">findings</text>

    <rect x="1000" y="164" width="200" height="70" rx="10" class="k-db" style="stroke-width:2.4"/>
    <text x="1100" y="193" text-anchor="middle" class="th">Persist chats</text>
    <text x="1100" y="213" text-anchor="middle" class="tx">Save message history</text>
    <line x1="1180" y1="70" x2="1180" y2="162" class="e-a d" marker-end="url(#h-h)"/>

    <!-- delegation row -->
    <line x1="518" y1="234" x2="518" y2="312" class="e" marker-end="url(#h-a)"/>
    <text x="526" y="294" class="tx">delegate</text>
    <rect x="468" y="314" width="160" height="70" rx="10" class="k-h"/>
    <text x="548" y="343" text-anchor="middle" class="th">Dispatch</text>
    <text x="548" y="363" text-anchor="middle" class="tx">Split worker tasks</text>

    <line x1="628" y1="349" x2="722" y2="349" class="e" marker-end="url(#h-a)"/>
    <text x="675" y="340" text-anchor="middle" class="tx">Send ×n</text>
    <rect x="736" y="302" width="160" height="70" rx="10" class="k-h" style="opacity:.45"/>
    <rect x="730" y="308" width="160" height="70" rx="10" class="k-h" style="opacity:.7"/>
    <rect x="724" y="314" width="160" height="70" rx="10" class="k-h" style="stroke-width:2.4"/>
    <text x="804" y="343" text-anchor="middle" class="th">Workers</text>
    <text x="804" y="363" text-anchor="middle" class="tx">Attempt &amp; evaluate</text>

    <line x1="896" y1="349" x2="962" y2="349" class="e" marker-end="url(#h-a)"/>
    <rect x="964" y="314" width="160" height="70" rx="10" class="k-h"/>
    <text x="1044" y="343" text-anchor="middle" class="th">Join workers</text>
    <text x="1044" y="363" text-anchor="middle" class="tx">Collect reports</text>
    <path d="M1000 314 V282 H850 V236" class="e" marker-end="url(#h-a)"/>
    <text x="1008" y="298" class="ta">edited</text>

    <!-- discuss row -->
    <path d="M290 94 V491 H466" class="e" marker-end="url(#h-a)"/>
    <text x="300" y="482" class="ta">discuss</text>
    <rect x="468" y="456" width="160" height="70" rx="10" class="k-h"/>
    <text x="548" y="485" text-anchor="middle" class="th">Discuss LLM</text>
    <text x="548" y="505" text-anchor="middle" class="tx">Read-only reply</text>

    <line x1="628" y1="476" x2="722" y2="476" class="e" marker-end="url(#h-a)"/>
    <text x="675" y="468" text-anchor="middle" class="tx">calls</text>
    <line x1="724" y1="506" x2="630" y2="506" class="e" marker-end="url(#h-a)"/>
    <text x="675" y="523" text-anchor="middle" class="tx">results</text>

    <rect x="724" y="456" width="160" height="70" rx="10" class="k-mcp"/>
    <text x="804" y="485" text-anchor="middle" class="th">Read tools</text>
    <text x="804" y="505" text-anchor="middle" class="tx">Read &amp; delegate</text>

    <path d="M750 456 V416 H575 V386" class="e" marker-end="url(#h-a)"/>
    <text x="660" y="410" text-anchor="middle" class="tx">delegate</text>
    <line x1="884" y1="491" x2="962" y2="491" class="e" marker-end="url(#h-a)"/>
    <text x="923" y="482" text-anchor="middle" class="tx">step limit</text>
    <path d="M548 526 V548 H976 V504" class="e" marker-end="url(#h-a)"/>
    <text x="762" y="542" text-anchor="middle" class="tx">no tool calls</text>

    <circle cx="976" cy="491" r="11" class="box" style="stroke:var(--ink);stroke-width:2"/><circle cx="976" cy="491" r="5" class="k-ink"/>
    <text x="976" y="471" text-anchor="middle" class="tx">END</text>
    <path d="M987 491 H1145 V236" class="e-a d" marker-end="url(#h-h)"/>
  </svg>
  <a class="more corner-b" href="architecture.html#graph">Full architecture →</a>
</figure>`,
});
