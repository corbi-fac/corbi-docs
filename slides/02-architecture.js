window.CorbiDeck.registerSlide({
  className: 'slide hero-slide',
  html: `
<div class="eyebrow">2 / 3 · Architecture</div>
<h2>The Harness</h2>
<figure class="fig hero">
  <svg viewBox="0 0 1240 660" role="img" aria-label="LangGraph state machine: start_run, then gather_info, which branches on the run's mode. In build mode call_llm loops with handle_tool; after a code call handle_tool goes to check_scene, which measures the scene and returns findings to call_llm. When handle_tool has a valid delegate batch it goes to dispatch, which sends each assignment to a worker node; the workers run at most three at a time and join_workers collects their reports. After delegated edits join_workers goes to check_scene; otherwise it returns to call_llm, or to discuss_llm in discuss mode. When the LLM returns no tool calls, verify runs the checks again and sends errors back to call_llm for up to three rounds, then save, then END. If the step budget is spent, handle_tool goes straight to save. In discuss mode discuss_llm loops with discuss_tools, which hold only read-only tools and the delegate tool, and ends without verify or save. After the graph returns, the runner persists the new chat rows on both branches.">
    <defs>
      <marker id="h-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="h-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
    </defs>

    <!-- build row -->
    <circle cx="40" cy="178" r="11" class="k-ink"/>
    <text x="40" y="214" text-anchor="middle" class="tx">START</text>
    <line x1="51" y1="178" x2="78" y2="178" class="e" marker-end="url(#h-a)"/>
    <rect x="80" y="150" width="130" height="56" rx="8" class="k-h"/>
    <text x="145" y="174" text-anchor="middle" class="tl">Start run</text>
    <text x="145" y="191" text-anchor="middle" class="tx">Init run &amp; stream</text>
    <line x1="210" y1="178" x2="248" y2="178" class="e" marker-end="url(#h-a)"/>
    <rect x="250" y="150" width="140" height="56" rx="8" class="k-h"/>
    <text x="320" y="174" text-anchor="middle" class="tl">Gather context</text>
    <text x="320" y="191" text-anchor="middle" class="tx">Chats, tools &amp; outline</text>
    <line x1="390" y1="178" x2="428" y2="178" class="e" marker-end="url(#h-a)"/>
    <text x="409" y="171" text-anchor="middle" class="ta" style="font-size:10.5px">build</text>
    <rect x="430" y="150" width="130" height="56" rx="8" class="k-h"/>
    <text x="495" y="174" text-anchor="middle" class="tl">Call LLM</text>
    <text x="495" y="191" text-anchor="middle" class="tx">Plan or reply</text>
    <line x1="560" y1="166" x2="658" y2="166" class="e" marker-end="url(#h-a)"/>
    <text x="609" y="160" text-anchor="middle" class="tx">no tool calls</text>
    <line x1="660" y1="192" x2="562" y2="192" class="e-a" marker-end="url(#h-h)"/>
    <text x="609" y="209" text-anchor="middle" class="ta" style="font-size:10.5px">fix errors ≤3×</text>
    <rect x="660" y="150" width="130" height="56" rx="8" class="k-h" style="stroke-width:2.4"/>
    <text x="725" y="174" text-anchor="middle" class="tl">Verify scene</text>
    <text x="725" y="191" text-anchor="middle" class="tx">Final sensor check</text>
    <line x1="790" y1="178" x2="878" y2="178" class="e" marker-end="url(#h-a)"/>
    <text x="834" y="171" text-anchor="middle" class="tx">passed / 3×</text>
    <rect x="880" y="150" width="130" height="56" rx="8" class="k-h" style="stroke-width:2.4"/>
    <text x="945" y="174" text-anchor="middle" class="tl">Save model</text>
    <text x="945" y="191" text-anchor="middle" class="tx">Write .blend file</text>
    <line x1="1010" y1="178" x2="1046" y2="178" class="e" marker-end="url(#h-a)"/>
    <circle cx="1060" cy="178" r="11" class="box" style="stroke:var(--ink);stroke-width:2"/><circle cx="1060" cy="178" r="5" class="k-ink"/>
    <text x="1060" y="214" text-anchor="middle" class="tx">END</text>

    <!-- tool row -->
    <rect x="430" y="270" width="130" height="56" rx="8" class="k-mcp"/>
    <text x="495" y="294" text-anchor="middle" class="tl">Run tools</text>
    <text x="495" y="311" text-anchor="middle" class="tx">Execute tool calls</text>
    <line x1="455" y1="206" x2="455" y2="268" class="e" marker-end="url(#h-a)"/>
    <text x="447" y="256" text-anchor="end" class="tx">tool calls</text>
    <line x1="490" y1="270" x2="490" y2="208" class="e" marker-end="url(#h-a)"/>
    <text x="496" y="232" class="tx">results</text>
    <path d="M495 326 V350 H945 V208" class="e-a d" marker-end="url(#h-h)"/>
    <text x="770" y="344" class="ta">step limit</text>
    <line x1="560" y1="298" x2="618" y2="298" class="e" marker-end="url(#h-a)"/>
    <text x="589" y="291" text-anchor="middle" class="tx">ran code</text>
    <rect x="620" y="270" width="130" height="56" rx="8" class="k-h"/>
    <text x="685" y="294" text-anchor="middle" class="tl">Check scene</text>
    <text x="685" y="311" text-anchor="middle" class="tx">Run scene sensors</text>
    <path d="M640 270 V250 H550 V208" class="e" marker-end="url(#h-a)"/>
    <text x="557" y="244" class="tx">findings</text>

    <rect x="972" y="270" width="175" height="56" rx="8" class="k-db" style="stroke-width:2.4"/>
    <text x="1059" y="294" text-anchor="middle" class="tl">Persist chats</text>
    <text x="1059" y="311" text-anchor="middle" class="tx">Save message history</text>
    <line x1="1060" y1="189" x2="1060" y2="268" class="e-a d" marker-end="url(#h-h)"/>

    <!-- delegation row -->
    <line x1="470" y1="326" x2="470" y2="408" class="e" marker-end="url(#h-a)"/>
    <text x="478" y="384" class="tx">delegate</text>
    <rect x="430" y="410" width="130" height="56" rx="8" class="k-h"/>
    <text x="495" y="434" text-anchor="middle" class="tl">Dispatch</text>
    <text x="495" y="451" text-anchor="middle" class="tx">Split worker tasks</text>
    <line x1="560" y1="438" x2="618" y2="438" class="e" marker-end="url(#h-a)"/>
    <text x="589" y="431" text-anchor="middle" class="tx">Send ×n</text>
    <rect x="632" y="398" width="130" height="56" rx="8" class="k-h" style="opacity:.45"/>
    <rect x="626" y="404" width="130" height="56" rx="8" class="k-h" style="opacity:.7"/>
    <rect x="620" y="410" width="130" height="56" rx="8" class="k-h" style="stroke-width:2.4"/>
    <text x="685" y="434" text-anchor="middle" class="tl">Workers</text>
    <text x="685" y="451" text-anchor="middle" class="tx">Attempt &amp; evaluate</text>
    <line x1="762" y1="438" x2="808" y2="438" class="e" marker-end="url(#h-a)"/>
    <rect x="810" y="410" width="130" height="56" rx="8" class="k-h"/>
    <text x="875" y="434" text-anchor="middle" class="tl">Join workers</text>
    <text x="875" y="451" text-anchor="middle" class="tx">Collect reports</text>
    <path d="M840 410 V372 H735 V328" class="e" marker-end="url(#h-a)"/>
    <text x="848" y="392" class="ta" style="font-size:10.5px">edited</text>

    <!-- discuss row -->
    <path d="M262 206 V588 H428" class="e" marker-end="url(#h-a)"/>
    <text x="270" y="581" class="ta" style="font-size:10.5px">discuss</text>
    <rect x="430" y="560" width="130" height="56" rx="8" class="k-h"/>
    <text x="495" y="584" text-anchor="middle" class="tl">Discuss LLM</text>
    <text x="495" y="601" text-anchor="middle" class="tx">Read-only reply</text>
    <line x1="560" y1="576" x2="618" y2="576" class="e" marker-end="url(#h-a)"/>
    <text x="589" y="570" text-anchor="middle" class="tx">calls</text>
    <line x1="620" y1="600" x2="562" y2="600" class="e" marker-end="url(#h-a)"/>
    <text x="589" y="614" text-anchor="middle" class="tx">results</text>
    <rect x="620" y="560" width="130" height="56" rx="8" class="k-mcp"/>
    <text x="685" y="584" text-anchor="middle" class="tl">Read tools</text>
    <text x="685" y="601" text-anchor="middle" class="tx">Read &amp; delegate</text>
    <path d="M640 560 V520 H520 V468" class="e" marker-end="url(#h-a)"/>
    <text x="582" y="514" text-anchor="middle" class="tx">delegate</text>
    <line x1="750" y1="588" x2="832" y2="588" class="e" marker-end="url(#h-a)"/>
    <text x="791" y="581" text-anchor="middle" class="tx">step limit</text>
    <path d="M495 616 V636 H845 V601" class="e" marker-end="url(#h-a)"/>
    <text x="670" y="630" text-anchor="middle" class="tx">no tool calls</text>
    <circle cx="845" cy="588" r="11" class="box" style="stroke:var(--ink);stroke-width:2"/><circle cx="845" cy="588" r="5" class="k-ink"/>
    <text x="845" y="569" text-anchor="middle" class="tx">END</text>
    <path d="M856 588 H958 V298 H970" class="e-a d" marker-end="url(#h-h)"/>
  </svg>
  <a class="more corner-b" href="architecture.html#graph">Full architecture →</a>
</figure>`,
});
