window.CorbiDeck.registerSlide({
  className: 'slide',
  html: `
<div class="eyebrow">Backup · The harness</div>
<h2>The harness, mapped to the course model</h2>
<figure class="fig">
  <svg viewBox="0 0 1250 660" role="img" aria-label="The course harness model with Corbi's parts: the user is the web app; inside the harness the agent loop is a LangGraph StateGraph, context is built by gather_info from the system prompt, scene outline, attached files and chat history, tools come from the MCP client plus local tools and a delegate tool that hands work to checked workers, guides are the system prompt with its tagging and editing rules and the tool docstrings, termination is a reply with no tool calls and no error findings, three spent fix rounds or a spent step budget, and the sensors are the scene checks after every code call and before a build saves. Tools and prompt are chosen by the run's mode. Corbi adds a run event stream and a save and persist step. Outside are the LLM, the corbi_server MCP server, Blender and the SQLite store.">
    <defs>
      <marker id="m-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="m-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk-m"/></marker>
      <marker id="m-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
    </defs>
    <!-- user -->
    <rect x="600" y="14" width="180" height="64" rx="10" class="k-mcp"/>
    <text x="690" y="40" text-anchor="middle" class="th">User</text>
    <text x="690" y="60" text-anchor="middle" class="tx">web app · drives the agent</text>
    <line x1="660" y1="78" x2="660" y2="118" class="e" marker-end="url(#m-a)"/>
    <text x="652" y="104" text-anchor="end" class="tx">POST /agent/run/stream</text>
    <line x1="720" y1="163" x2="720" y2="80" class="e" marker-end="url(#m-a)"/>
    <text x="728" y="104" class="tx">events in the response</text>

    <!-- harness frame -->
    <rect x="380" y="120" width="620" height="520" rx="16" class="hframe"/>
    <text x="400" y="142" class="th">Harness</text>
    <text x="462" y="142" class="tx">harness/, inside the API process</text>

    <!-- row 1 -->
    <g>
      <rect x="400" y="165" width="180" height="86" rx="10" class="k-h"/>
      <text x="490" y="192" text-anchor="middle" class="th">Sensors</text>
      <text x="490" y="210" text-anchor="middle" class="tx">scene checks after code</text>
      <text x="490" y="226" text-anchor="middle" class="tx">and worker edits, verify</text>
      <text x="490" y="240" text-anchor="middle" class="tx">before save · evaluators</text>
    </g>
    <rect x="600" y="165" width="180" height="86" rx="10" class="k-api"/>
    <text x="690" y="192" text-anchor="middle" class="th">Run event stream</text>
    <text x="690" y="210" text-anchor="middle" class="tx">LangGraph events</text>
    <text x="690" y="226" text-anchor="middle" class="tx">+ progress → SSE</text>

    <!-- row 2 -->
    <rect x="400" y="290" width="180" height="86" rx="10" class="k-h"/>
    <text x="490" y="317" text-anchor="middle" class="th">Tools</text>
    <text x="490" y="335" text-anchor="middle" class="tx">MCP + local tools</text>
    <text x="490" y="351" text-anchor="middle" class="tx">ToolNode · delegate</text>
    <g><text x="490" y="365" text-anchor="middle" class="tx">filtered by mode</text></g>
    <rect x="600" y="290" width="180" height="86" rx="10" class="k-h" style="stroke-width:2.6"/>
    <text x="690" y="317" text-anchor="middle" class="th">Agent loop ↻</text>
    <text x="690" y="335" text-anchor="middle" class="tx">LangGraph StateGraph</text>
    <text x="690" y="351" text-anchor="middle" class="tx">call_llm ⇄ handle_tool</text>
    <text x="690" y="365" text-anchor="middle" class="tx">lead ⇢ workers</text>
    <rect x="800" y="290" width="180" height="86" rx="10" class="k-h"/>
    <text x="890" y="317" text-anchor="middle" class="th">Context</text>
    <g><text x="890" y="335" text-anchor="middle" class="tx">mode's prompt + scene</text></g>
    <text x="890" y="351" text-anchor="middle" class="tx">outline + files list</text>
    <text x="890" y="365" text-anchor="middle" class="tx">+ chats + prompt</text>

    <!-- row 3 -->
    <rect x="400" y="420" width="180" height="86" rx="10" class="k-h"/>
    <text x="490" y="447" text-anchor="middle" class="th">MCP client</text>
    <text x="490" y="465" text-anchor="middle" class="tx">MultiServerMCPClient</text>
    <text x="490" y="481" text-anchor="middle" class="tx">tools loaded each run</text>
    <rect x="600" y="420" width="180" height="98" rx="10" class="k-h"/>
    <text x="690" y="447" text-anchor="middle" class="th">Termination</text>
    <text x="690" y="465" text-anchor="middle" class="tx">reply has no tool_calls</text>
    <g>
      <text x="690" y="481" text-anchor="middle" class="tx">and no errors, or 3 fix</text>
      <text x="690" y="495" text-anchor="middle" class="tx">rounds, or 100 steps</text>
      <text x="690" y="509" text-anchor="middle" class="tx" style="font-size:9.5px">workers: 1 revision</text>
    </g>
    <rect x="800" y="420" width="180" height="86" rx="10" class="k-h"/>
    <text x="890" y="447" text-anchor="middle" class="th">Guides</text>
    <text x="890" y="465" text-anchor="middle" class="tx">system_prompt.py</text>
    <g>
      <text x="890" y="481" text-anchor="middle" class="tx">mode · tags · edits · regs</text>
      <text x="890" y="495" text-anchor="middle" class="tx">+ tool docstrings</text>
    </g>

    <!-- row 4 -->
    <rect x="600" y="540" width="180" height="86" rx="10" class="k-api"/>
    <text x="690" y="567" text-anchor="middle" class="th">Save + persist</text>
    <g><text x="690" y="585" text-anchor="middle" class="tx">build: .blend + models row</text></g>
    <text x="690" y="601" text-anchor="middle" class="tx">then the chat rows</text>

    <!-- outside -->
    <rect x="1040" y="290" width="190" height="86" rx="10" class="k-mcp"/>
    <text x="1135" y="317" text-anchor="middle" class="th">LLM</text>
    <text x="1135" y="335" text-anchor="middle" class="tx">Anthropic · Gemini</text>
    <text x="1135" y="351" text-anchor="middle" class="tx">bound to the tools</text>
    <rect x="1040" y="540" width="190" height="86" rx="10" class="k-db"/>
    <text x="1135" y="567" text-anchor="middle" class="th">SQLite + projects/</text>
    <text x="1135" y="585" text-anchor="middle" class="tx">chats = memory</text>
    <text x="1135" y="601" text-anchor="middle" class="tx">models = saves · files</text>
    <rect x="200" y="420" width="150" height="86" rx="10" class="k-mcp"/>
    <text x="275" y="447" text-anchor="middle" class="th">MCP server</text>
    <text x="275" y="465" text-anchor="middle" class="tx">corbi_server</text>
    <text x="275" y="481" text-anchor="middle" class="tx">stdio subprocess</text>
    <rect x="20" y="420" width="150" height="86" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="95" y="447" text-anchor="middle" class="th">the world</text>
    <text x="95" y="465" text-anchor="middle" class="tx">Blender scene</text>
    <text x="95" y="481" text-anchor="middle" class="tx">bpy over TCP</text>

    <!-- edges -->
    <line x1="690" y1="288" x2="690" y2="253" class="e" marker-end="url(#m-a)"/>
    <line x1="490" y1="290" x2="490" y2="253" class="e-m d" marker-end="url(#m-m)"/>
    <path d="M490 165 V154 H890 V288" class="e-m d" marker-end="url(#m-m)"/>
    <g><text x="896" y="226" class="tx">findings</text></g>
    <line x1="490" y1="378" x2="490" y2="418" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>
    <text x="498" y="402" class="tx">calls</text>
    <line x1="598" y1="333" x2="582" y2="333" class="e" marker-end="url(#m-a)"/>
    <line x1="690" y1="376" x2="690" y2="418" class="e" marker-end="url(#m-a)"/>
    <line x1="690" y1="518" x2="690" y2="538" class="e" marker-end="url(#m-a)"/>
    <line x1="890" y1="420" x2="890" y2="380" class="e" marker-end="url(#m-a)"/>
    <text x="884" y="412" text-anchor="end" class="tx">feedforward</text>
    <line x1="980" y1="320" x2="1038" y2="320" class="e" marker-end="url(#m-a)"/>
    <line x1="1038" y1="346" x2="982" y2="346" class="e" marker-end="url(#m-a)"/>
    <path d="M1080 540 V398 H860 V380" class="e" marker-end="url(#m-a)"/>
    <text x="1074" y="470" text-anchor="end" class="tx">chat history</text>
    <line x1="780" y1="583" x2="1038" y2="583" class="e" marker-end="url(#m-a)"/>
    <text x="910" y="576" text-anchor="middle" class="tx">writes</text>
    <line x1="398" y1="463" x2="352" y2="463" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>
    <line x1="198" y1="463" x2="172" y2="463" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>
    <path d="M600 605 H95 V508" class="e-a d" marker-end="url(#m-h)"/>
    <text x="300" y="598" class="ta">save_file() called directly, not as a tool</text>
  </svg>
</figure>
<a class="more" href="architecture.html#harness">The harness in detail →</a>`,
});
