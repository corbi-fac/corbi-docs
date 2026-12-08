window.CorbiDeck.registerSlide({
  className: 'slide hero-slide',
  html: `
<div class="eyebrow">The harness</div>
<h2>The harness, mapped to the course model</h2>
<figure class="fig hero">
  <svg viewBox="0 0 1240 580" role="img" aria-label="The course harness model with Corbi's parts: the user is the web app; inside the harness the agent loop is a LangGraph StateGraph, context is built by gather_info from the system prompt, scene outline, attached files and chat history, tools come from the MCP client plus local tools and a delegate tool that hands work to checked workers, guides are the system prompt with its tagging and editing rules and the tool docstrings, termination is a reply with no tool calls and no error findings, three spent fix rounds or a spent step budget, and the sensors are the scene checks after every code call and before a build saves. Corbi adds a run event stream and a save and persist step. Outside on the left are the Blender world and corbi_server MCP server; on the right are the LLM and SQLite store.">
    <defs>
      <marker id="m-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk"/></marker>
      <marker id="m-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk-m"/></marker>
      <marker id="m-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="mk-a"/></marker>
    </defs>

    <!-- user -->
    <rect x="495" y="10" width="200" height="60" rx="10" class="k-mcp"/>
    <text x="595" y="34" text-anchor="middle" class="th">User</text>
    <text x="595" y="54" text-anchor="middle" class="tx">Web app · prompts &amp; reviews</text>
    <line x1="560" y1="70" x2="560" y2="96" class="e" marker-end="url(#m-a)"/>
    <text x="550" y="88" text-anchor="end" class="tx">Start run</text>
    <line x1="630" y1="130" x2="630" y2="72" class="e" marker-end="url(#m-a)"/>
    <text x="640" y="88" class="tx">Live updates</text>

    <!-- harness frame -->
    <rect x="245" y="98" width="690" height="466" rx="16" class="hframe"/>
    <text x="265" y="120" class="th">Harness</text>
    <text x="330" y="120" class="tx">Backend orchestration loop</text>

    <!-- row 1 -->
    <rect x="270" y="138" width="200" height="94" rx="10" class="k-h"/>
    <text x="370" y="164" text-anchor="middle" class="th">Sensors</text>
    <text x="370" y="186" text-anchor="middle" class="tx">Check tags, mesh &amp; height</text>
    <text x="370" y="204" text-anchor="middle" class="tx">After edits &amp; before save</text>

    <rect x="495" y="138" width="200" height="94" rx="10" class="k-api"/>
    <text x="595" y="164" text-anchor="middle" class="th">Run event stream</text>
    <text x="595" y="186" text-anchor="middle" class="tx">Live progress &amp; tool status</text>
    <text x="595" y="204" text-anchor="middle" class="tx">Streamed to the web UI</text>

    <rect x="715" y="138" width="200" height="94" rx="10" class="k-h"/>
    <text x="815" y="164" text-anchor="middle" class="th">Context</text>
    <text x="815" y="186" text-anchor="middle" class="tx">Chat history + scene outline</text>
    <text x="815" y="204" text-anchor="middle" class="tx">Attached briefs &amp; images</text>

    <!-- row 2 -->
    <rect x="270" y="272" width="200" height="94" rx="10" class="k-h"/>
    <text x="370" y="298" text-anchor="middle" class="th">Tools</text>
    <text x="370" y="318" text-anchor="middle" class="tx">Blender, RAG, web &amp; map</text>
    <text x="370" y="334" text-anchor="middle" class="tx">Subagent delegation</text>
    <text x="370" y="350" text-anchor="middle" class="tx">(Read-only in discuss)</text>

    <rect x="495" y="272" width="200" height="94" rx="10" class="k-h" style="stroke-width:2.6"/>
    <text x="595" y="298" text-anchor="middle" class="th">Agent loop ↻</text>
    <text x="595" y="320" text-anchor="middle" class="tx">Plan → run tools → check</text>
    <text x="595" y="338" text-anchor="middle" class="tx">Delegates parallel tasks</text>

    <rect x="715" y="272" width="200" height="94" rx="10" class="k-h"/>
    <text x="815" y="298" text-anchor="middle" class="th">Guides</text>
    <text x="815" y="320" text-anchor="middle" class="tx">Architecture &amp; tag rules</text>
    <text x="815" y="338" text-anchor="middle" class="tx">Mode prompt &amp; tool docs</text>

    <!-- row 3 -->
    <rect x="282" y="396" width="200" height="94" rx="10" class="k-h" style="opacity:.45"/>
    <rect x="276" y="402" width="200" height="94" rx="10" class="k-h" style="opacity:.7"/>
    <rect x="270" y="408" width="200" height="94" rx="10" class="k-h" style="stroke-width:2.4"/>
    <text x="370" y="434" text-anchor="middle" class="th">MCP clients</text>
    <text x="370" y="456" text-anchor="middle" class="tx">Connects 3D &amp; site tools</text>
    <text x="370" y="474" text-anchor="middle" class="tx">Hides unavailable tools</text>

    <rect x="495" y="408" width="200" height="106" rx="10" class="k-h"/>
    <text x="595" y="434" text-anchor="middle" class="th">Termination</text>
    <text x="595" y="456" text-anchor="middle" class="tx">Done when checks pass,</text>
    <text x="595" y="474" text-anchor="middle" class="tx">after 3 fix rounds,</text>
    <text x="595" y="492" text-anchor="middle" class="tx">or at 100-step limit</text>

    <rect x="715" y="408" width="200" height="94" rx="10" class="k-api"/>
    <text x="815" y="434" text-anchor="middle" class="th">Save + persist</text>
    <text x="815" y="456" text-anchor="middle" class="tx">Saves .blend model</text>
    <text x="815" y="474" text-anchor="middle" class="tx">&amp; stores chat history</text>

    <!-- outside left -->
    <rect x="20" y="210" width="180" height="94" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="110" y="240" text-anchor="middle" class="th">3D World (Blender)</text>
    <text x="110" y="262" text-anchor="middle" class="tx">Live 3D scene</text>
    <text x="110" y="280" text-anchor="middle" class="tx">Authored via Python</text>

    <rect x="32" y="396" width="180" height="94" rx="10" class="k-mcp" style="opacity:.45"/>
    <rect x="26" y="402" width="180" height="94" rx="10" class="k-mcp" style="opacity:.7"/>
    <rect x="20" y="408" width="180" height="94" rx="10" class="k-mcp" style="stroke-width:2.4"/>
    <text x="110" y="438" text-anchor="middle" class="th">MCP servers</text>
    <text x="110" y="460" text-anchor="middle" class="tx">Runs Blender &amp; OSM tools</text>
    <text x="110" y="478" text-anchor="middle" class="tx">Local subprocesses</text>

    <!-- outside right -->
    <rect x="980" y="272" width="240" height="94" rx="10" class="k-mcp"/>
    <text x="1100" y="302" text-anchor="middle" class="th">LLM</text>
    <text x="1100" y="324" text-anchor="middle" class="tx">Anthropic · Gemini</text>
    <text x="1100" y="342" text-anchor="middle" class="tx">Prompt caching enabled</text>

    <rect x="980" y="408" width="240" height="94" rx="10" class="k-db"/>
    <text x="1100" y="438" text-anchor="middle" class="th">SQLite + projects/</text>
    <text x="1100" y="460" text-anchor="middle" class="tx">Projects, chats &amp; sessions</text>
    <text x="1100" y="478" text-anchor="middle" class="tx">Saved .blend versions</text>

    <!-- edges -->
    <line x1="595" y1="270" x2="595" y2="234" class="e" marker-end="url(#m-a)"/>
    <line x1="370" y1="270" x2="370" y2="234" class="e-m d" marker-end="url(#m-m)"/>
    <line x1="470" y1="185" x2="493" y2="185" class="e-m d"/>
    <path d="M370 232 V252 H775 V234" class="e-m d" marker-end="url(#m-m)"/>
    <text x="480" y="246" class="tx">findings</text>

    <line x1="370" y1="368" x2="370" y2="406" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>
    <text x="380" y="392" class="tx">calls</text>
    <line x1="493" y1="319" x2="472" y2="319" class="e" marker-end="url(#m-a)"/>
    <line x1="595" y1="366" x2="595" y2="406" class="e" marker-end="url(#m-a)"/>
    <line x1="695" y1="455" x2="713" y2="455" class="e" marker-end="url(#m-a)"/>
    <line x1="815" y1="272" x2="815" y2="234" class="e" marker-end="url(#m-a)"/>
    <text x="823" y="256" class="tx">rules</text>
    <path d="M695 296 H705 V208 H713" class="e" marker-end="url(#m-a)"/>

    <line x1="695" y1="335" x2="978" y2="335" class="e" marker-end="url(#m-a)"/>
    <line x1="978" y1="305" x2="697" y2="305" class="e" marker-end="url(#m-a)"/>

    <path d="M1100 408 V185 H917" class="e" marker-end="url(#m-a)"/>
    <text x="1108" y="248" class="tx">chat history</text>
    <line x1="915" y1="455" x2="978" y2="455" class="e" marker-end="url(#m-a)"/>
    <text x="946" y="447" text-anchor="middle" class="tx">writes</text>

    <line x1="268" y1="455" x2="214" y2="455" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>
    <line x1="110" y1="394" x2="110" y2="306" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>

    <path d="M815 502 V546 H224 V257 H202" class="e-a d" marker-end="url(#m-h)"/>
    <text x="520" y="538" text-anchor="middle" class="ta">Auto-saves .blend into 3D World on finish</text>
  </svg>
  <a class="more corner-b" href="architecture.html#harness">The harness in detail →</a>
</figure>`,
});
