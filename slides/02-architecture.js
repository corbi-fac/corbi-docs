window.CorbiDeck.registerSlide({
  className: 'slide hero-slide',
  html: `
<div class="eyebrow">2 / 3 · Architecture</div>
<h2>The LangGraph graph, and where it checks itself</h2>
<figure class="fig hero">
  <svg viewBox="0 0 1240 660" role="img" aria-label="LangGraph state machine: start_run, then gather_info, which branches on the run's mode. In build mode call_llm loops with handle_tool; after a code call handle_tool goes to check_scene, which measures the scene and returns findings to call_llm. When handle_tool has a valid delegate batch it goes to dispatch, which sends each assignment to a worker node; the workers run at most three at a time and join_workers collects their reports. After delegated edits join_workers goes to check_scene; otherwise it returns to call_llm, or to discuss_llm in discuss mode. When the LLM returns no tool calls, verify runs the checks again and sends errors back to call_llm for up to three rounds, then save, then END. If the step budget is spent, handle_tool goes straight to save. In discuss mode discuss_llm loops with discuss_tools, which hold only read-only tools and the delegate tool, and ends without verify or save. After the graph returns, the runner persists the new chat rows on both branches.">
    <defs>
      <marker id="h-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="h-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
    </defs>
    <!-- tags -->
    <rect x="80" y="38" width="66" height="20" rx="4" class="tag"/><text x="86" y="52" class="ta">User I/O</text>
    <rect x="250" y="38" width="122" height="20" rx="4" class="tag"/><text x="256" y="52" class="ta">Context + Guides</text>
    <rect x="430" y="38" width="122" height="20" rx="4" class="tag"/><text x="436" y="52" class="ta">Agent loop ↔ LLM</text>
    <rect x="660" y="38" width="152" height="20" rx="4" class="tag"/><text x="666" y="52" class="ta">Sensors + Termination</text>
    <rect x="880" y="38" width="86" height="20" rx="4" class="tag-c"/><text x="886" y="52" class="tapi">Corbi: save</text>
    <rect x="1015" y="38" width="90" height="20" rx="4" class="tag"/><text x="1021" y="52" class="ta">Termination</text>
    <rect x="290" y="212" width="136" height="20" rx="4" class="tag"/><text x="296" y="226" class="ta">Tools + MCP client</text>
    <rect x="690" y="242" width="62" height="20" rx="4" class="tag"/><text x="696" y="256" class="ta">Sensors</text>
    <rect x="972" y="242" width="110" height="20" rx="4" class="tag-c"/><text x="978" y="256" class="tapi">Corbi: persist</text>
    <rect x="290" y="420" width="128" height="20" rx="4" class="tag-c"/><text x="296" y="434" class="tapi">Corbi: delegation</text>

    <!-- annotations -->
    <text x="80" y="134" class="tx">progress: "Waiting..."</text>
    <text x="250" y="74" class="tx">read chats · load_tools()</text>
    <text x="250" y="89" class="tx">+ local tools + delegate</text>
    <text x="250" y="104" class="tx">keep the mode's tools</text>
    <text x="250" y="119" class="tx">scene outline · baseline</text>
    <text x="250" y="134" class="tx">bind model, build prompt</text>
    <text x="430" y="119" class="tx">model.ainvoke(messages)</text>
    <text x="430" y="134" class="tx">streams text-delta</text>
    <text x="660" y="86" class="ta">code or edits this turn?</text>
    <text x="660" y="102" class="tx">measure_scene + run_checks</text>
    <text x="660" y="118" class="tx">+ out-of-target changes</text>
    <text x="660" y="134" class="tx">errors → hidden fix message</text>
    <text x="880" y="86" class="ta">Blender reachable?</text>
    <text x="880" y="102" class="tx">save_file → tmp .blend</text>
    <text x="880" y="118" class="tx">copied under the model's slug</text>
    <text x="880" y="134" class="tx">models row + commit</text>

    <!-- build row -->
    <circle cx="40" cy="178" r="11" class="k-ink"/>
    <text x="40" y="214" text-anchor="middle" class="tx">START</text>
    <line x1="51" y1="178" x2="78" y2="178" class="e" marker-end="url(#h-a)"/>
    <rect x="80" y="150" width="130" height="56" rx="8" class="k-h"/><text x="145" y="183" text-anchor="middle" class="tl">start_run</text>
    <line x1="210" y1="178" x2="248" y2="178" class="e" marker-end="url(#h-a)"/>
    <rect x="250" y="150" width="140" height="56" rx="8" class="k-h"/><text x="320" y="183" text-anchor="middle" class="tl">gather_info</text>
    <line x1="390" y1="178" x2="428" y2="178" class="e" marker-end="url(#h-a)"/>
    <text x="409" y="171" text-anchor="middle" class="ta" style="font-size:10.5px">build</text>
    <rect x="430" y="150" width="130" height="56" rx="8" class="k-h"/><text x="495" y="183" text-anchor="middle" class="tl">call_llm</text>
    <line x1="560" y1="166" x2="658" y2="166" class="e" marker-end="url(#h-a)"/>
    <text x="609" y="160" text-anchor="middle" class="tx">no tool_calls</text>
    <line x1="660" y1="192" x2="562" y2="192" class="e-a" marker-end="url(#h-h)"/>
    <text x="609" y="209" text-anchor="middle" class="ta" style="font-size:10.5px">fix errors ≤3×</text>
    <rect x="660" y="150" width="130" height="56" rx="8" class="k-h" style="stroke-width:2.4"/><text x="725" y="183" text-anchor="middle" class="tl">verify</text>
    <line x1="790" y1="178" x2="878" y2="178" class="e" marker-end="url(#h-a)"/>
    <text x="834" y="171" text-anchor="middle" class="tx">no errors,</text>
    <text x="834" y="194" text-anchor="middle" class="tx">or 3 rounds</text>
    <rect x="880" y="150" width="130" height="56" rx="8" class="k-h" style="stroke-width:2.4"/><text x="945" y="183" text-anchor="middle" class="tl">save</text>
    <line x1="1010" y1="178" x2="1046" y2="178" class="e" marker-end="url(#h-a)"/>
    <circle cx="1060" cy="178" r="11" class="box" style="stroke:var(--ink);stroke-width:2"/><circle cx="1060" cy="178" r="5" class="k-ink"/>
    <text x="1060" y="214" text-anchor="middle" class="tx">END</text>
    <text x="1085" y="168" class="tx">stream ends with finish,</text>
    <text x="1085" y="183" class="tx">or error when the step</text>
    <text x="1085" y="198" class="tx">limit stopped the run</text>

    <!-- tool row -->
    <rect x="430" y="270" width="130" height="56" rx="8" class="k-mcp"/><text x="495" y="303" text-anchor="middle" class="tl">handle_tool</text>
    <line x1="455" y1="206" x2="455" y2="268" class="e" marker-end="url(#h-a)"/>
    <text x="447" y="256" text-anchor="end" class="tx">tool_calls</text>
    <line x1="490" y1="270" x2="490" y2="208" class="e" marker-end="url(#h-a)"/>
    <text x="496" y="232" class="tx">results</text>
    <text x="420" y="286" text-anchor="end" class="tx">progress per call</text>
    <text x="420" y="300" text-anchor="end" class="tx">ToolNode → tools</text>
    <text x="420" y="314" text-anchor="end" class="tx">"Not run" when the</text>
    <text x="420" y="328" text-anchor="end" class="tx">budget is spent</text>
    <path d="M495 326 V350 H945 V208" class="e-a d" marker-end="url(#h-h)"/>
    <text x="770" y="344" class="ta">fewer than 5 steps left</text>
    <line x1="560" y1="298" x2="618" y2="298" class="e" marker-end="url(#h-a)"/>
    <text x="589" y="291" text-anchor="middle" class="tx">ran code</text>
    <rect x="620" y="270" width="130" height="56" rx="8" class="k-h"/><text x="685" y="303" text-anchor="middle" class="tl">check_scene</text>
    <path d="M640 270 V250 H550 V208" class="e" marker-end="url(#h-a)"/>
    <text x="557" y="244" class="tx">findings + diff</text>
    <text x="760" y="286" class="tx">measure_scene → run_checks</text>
    <text x="760" y="300" class="tx">hidden findings + diff</text>

    <rect x="972" y="270" width="175" height="56" rx="8" class="k-db" style="stroke-width:2.4"/>
    <text x="1059" y="295" text-anchor="middle" class="tl">persist chats</text>
    <text x="1059" y="312" text-anchor="middle" class="tx">after the graph returns</text>
    <line x1="1060" y1="189" x2="1060" y2="268" class="e-a d" marker-end="url(#h-h)"/>
    <text x="972" y="344" class="tx">user · assistant · tool rows</text>
    <text x="972" y="359" class="tx">hidden check messages too</text>

    <!-- delegation row -->
    <line x1="470" y1="326" x2="470" y2="408" class="e" marker-end="url(#h-a)"/>
    <text x="478" y="384" class="tx">valid delegate batch</text>
    <rect x="430" y="410" width="130" height="56" rx="8" class="k-h"/><text x="495" y="443" text-anchor="middle" class="tl">dispatch</text>
    <line x1="560" y1="438" x2="618" y2="438" class="e" marker-end="url(#h-a)"/>
    <text x="589" y="431" text-anchor="middle" class="tx">Send ×n</text>
    <rect x="632" y="398" width="130" height="56" rx="8" class="k-h" style="opacity:.45"/>
    <rect x="626" y="404" width="130" height="56" rx="8" class="k-h" style="opacity:.7"/>
    <rect x="620" y="410" width="130" height="56" rx="8" class="k-h" style="stroke-width:2.4"/>
    <text x="685" y="436" text-anchor="middle" class="tl">worker</text>
    <text x="685" y="452" text-anchor="middle" class="tx">attempt ⇄ evaluate</text>
    <line x1="762" y1="438" x2="808" y2="438" class="e" marker-end="url(#h-a)"/>
    <rect x="810" y="410" width="130" height="56" rx="8" class="k-h"/><text x="875" y="443" text-anchor="middle" class="tl">join_workers</text>
    <path d="M840 410 V372 H735 V328" class="e" marker-end="url(#h-a)"/>
    <text x="848" y="392" class="ta" style="font-size:10.5px">delegated edits</text>
    <text x="430" y="482" class="tx">one job per assignment</text>
    <text x="620" y="482" class="tx">≤3 at once · own graph</text>
    <text x="810" y="482" class="tx">reports → one tool result</text>
    <text x="810" y="497" class="tx">no edits → call_llm,</text>
    <text x="810" y="511" class="tx">or discuss_llm in discuss</text>

    <!-- discuss row -->
    <path d="M262 206 V588 H428" class="e" marker-end="url(#h-a)"/>
    <text x="270" y="581" class="ta" style="font-size:10.5px">discuss</text>
    <rect x="430" y="528" width="140" height="20" rx="4" class="tag-c"/><text x="436" y="542" class="tapi">Corbi: discuss mode</text>
    <rect x="430" y="560" width="130" height="56" rx="8" class="k-h"/><text x="495" y="593" text-anchor="middle" class="tl">discuss_llm</text>
    <line x1="560" y1="576" x2="618" y2="576" class="e" marker-end="url(#h-a)"/>
    <text x="589" y="570" text-anchor="middle" class="tx">calls</text>
    <line x1="620" y1="600" x2="562" y2="600" class="e" marker-end="url(#h-a)"/>
    <text x="589" y="614" text-anchor="middle" class="tx">results</text>
    <rect x="620" y="560" width="130" height="56" rx="8" class="k-mcp"/><text x="685" y="593" text-anchor="middle" class="tl">discuss_tools</text>
    <path d="M640 560 V520 H520 V468" class="e" marker-end="url(#h-a)"/>
    <text x="582" y="514" text-anchor="middle" class="tx">delegate</text>
    <line x1="750" y1="588" x2="832" y2="588" class="e" marker-end="url(#h-a)"/>
    <text x="791" y="581" text-anchor="middle" class="tx">step limit</text>
    <path d="M495 616 V636 H845 V601" class="e" marker-end="url(#h-a)"/>
    <text x="630" y="630" class="tx">no tool_calls: no verify, no save</text>
    <circle cx="845" cy="588" r="11" class="box" style="stroke:var(--ink);stroke-width:2"/><circle cx="845" cy="588" r="5" class="k-ink"/>
    <text x="845" y="569" text-anchor="middle" class="tx">END</text>
    <path d="M856 588 H958 V298 H970" class="e-a d" marker-end="url(#h-h)"/>
    <text x="866" y="604" class="tx">chats persisted, no save</text>
  </svg>
  <div class="card corner-gl"><h3>Guards and sensors</h3><p>The scene is measured after every code call and again before saving. Errors go back to the model, up to three times.</p></div>
  <a class="more corner-b" href="architecture.html#graph">Full architecture →</a>
</figure>`,
});
