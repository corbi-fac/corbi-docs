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
    <text x="595" y="54" text-anchor="middle" class="tx">web app · drives the agent</text>
    <line x1="560" y1="70" x2="560" y2="96" class="e" marker-end="url(#m-a)"/>
    <text x="550" y="88" text-anchor="end" class="tx">POST /agent/run/stream</text>
    <line x1="630" y1="130" x2="630" y2="72" class="e" marker-end="url(#m-a)"/>
    <text x="640" y="88" class="tx">SSE events</text>

    <!-- harness frame -->
    <rect x="245" y="98" width="690" height="466" rx="16" class="hframe"/>
    <text x="265" y="120" class="th">Harness</text>
    <text x="330" y="120" class="tx">harness/, inside the API process</text>

    <!-- row 1 -->
    <rect x="270" y="138" width="200" height="94" rx="10" class="k-h"/>
    <text x="370" y="164" text-anchor="middle" class="th">Sensors</text>
    <text x="370" y="184" text-anchor="middle" class="tx">scene checks after code</text>
    <text x="370" y="200" text-anchor="middle" class="tx">&amp; worker edits · verify</text>
    <text x="370" y="216" text-anchor="middle" class="tx">before save · evaluators</text>

    <rect x="495" y="138" width="200" height="94" rx="10" class="k-api"/>
    <text x="595" y="164" text-anchor="middle" class="th">Run event stream</text>
    <text x="595" y="186" text-anchor="middle" class="tx">LangGraph events</text>
    <text x="595" y="204" text-anchor="middle" class="tx">+ progress → SSE</text>

    <rect x="715" y="138" width="200" height="94" rx="10" class="k-h"/>
    <text x="815" y="164" text-anchor="middle" class="th">Context</text>
    <text x="815" y="184" text-anchor="middle" class="tx">mode prompt + scene</text>
    <text x="815" y="200" text-anchor="middle" class="tx">outline + files list</text>
    <text x="815" y="216" text-anchor="middle" class="tx">+ chats + prompt</text>

    <!-- row 2 -->
    <rect x="270" y="272" width="200" height="94" rx="10" class="k-h"/>
    <text x="370" y="298" text-anchor="middle" class="th">Tools</text>
    <text x="370" y="318" text-anchor="middle" class="tx">MCP + local tools</text>
    <text x="370" y="334" text-anchor="middle" class="tx">ToolNode · delegate</text>
    <text x="370" y="350" text-anchor="middle" class="tx">filtered by mode</text>

    <rect x="495" y="272" width="200" height="94" rx="10" class="k-h" style="stroke-width:2.6"/>
    <text x="595" y="298" text-anchor="middle" class="th">Agent loop ↻</text>
    <text x="595" y="318" text-anchor="middle" class="tx">LangGraph StateGraph</text>
    <text x="595" y="334" text-anchor="middle" class="tx">call_llm ⇄ handle_tool</text>
    <text x="595" y="350" text-anchor="middle" class="tx">lead ⇢ workers</text>

    <rect x="715" y="272" width="200" height="94" rx="10" class="k-h"/>
    <text x="815" y="298" text-anchor="middle" class="th">Guides</text>
    <text x="815" y="318" text-anchor="middle" class="tx">system_prompt.py</text>
    <text x="815" y="334" text-anchor="middle" class="tx">mode · tags · edits · regs</text>
    <text x="815" y="350" text-anchor="middle" class="tx">+ tool docstrings</text>

    <!-- row 3 -->
    <rect x="270" y="408" width="200" height="94" rx="10" class="k-h"/>
    <text x="370" y="434" text-anchor="middle" class="th">MCP client</text>
    <text x="370" y="456" text-anchor="middle" class="tx">MultiServerMCPClient</text>
    <text x="370" y="474" text-anchor="middle" class="tx">tools loaded each run</text>

    <rect x="495" y="408" width="200" height="106" rx="10" class="k-h"/>
    <text x="595" y="434" text-anchor="middle" class="th">Termination</text>
    <text x="595" y="454" text-anchor="middle" class="tx">no tool_calls &amp; no errors,</text>
    <text x="595" y="470" text-anchor="middle" class="tx">or 3 fix rounds,</text>
    <text x="595" y="486" text-anchor="middle" class="tx">or 100 steps</text>
    <text x="595" y="502" text-anchor="middle" class="tx" style="font-size:9.5px">workers: 1 revision</text>

    <rect x="715" y="408" width="200" height="94" rx="10" class="k-api"/>
    <text x="815" y="434" text-anchor="middle" class="th">Save + persist</text>
    <text x="815" y="456" text-anchor="middle" class="tx">build: .blend + models row</text>
    <text x="815" y="474" text-anchor="middle" class="tx">then the chat rows</text>

    <!-- outside left -->
    <rect x="20" y="210" width="180" height="94" rx="10" class="box" style="stroke-dasharray:5 4"/>
    <text x="110" y="240" text-anchor="middle" class="th">the world</text>
    <text x="110" y="262" text-anchor="middle" class="tx">Blender scene</text>
    <text x="110" y="280" text-anchor="middle" class="tx">bpy over TCP</text>

    <rect x="20" y="408" width="180" height="94" rx="10" class="k-mcp"/>
    <text x="110" y="438" text-anchor="middle" class="th">MCP server</text>
    <text x="110" y="460" text-anchor="middle" class="tx">corbi_server</text>
    <text x="110" y="478" text-anchor="middle" class="tx">stdio subprocess</text>

    <!-- outside right -->
    <rect x="980" y="272" width="240" height="94" rx="10" class="k-mcp"/>
    <text x="1100" y="302" text-anchor="middle" class="th">LLM</text>
    <text x="1100" y="324" text-anchor="middle" class="tx">Anthropic · Gemini</text>
    <text x="1100" y="342" text-anchor="middle" class="tx">bound to the tools</text>

    <rect x="980" y="408" width="240" height="94" rx="10" class="k-db"/>
    <text x="1100" y="438" text-anchor="middle" class="th">SQLite + projects/</text>
    <text x="1100" y="460" text-anchor="middle" class="tx">chats = memory</text>
    <text x="1100" y="478" text-anchor="middle" class="tx">models = saves · files</text>

    <!-- edges -->
    <line x1="595" y1="270" x2="595" y2="234" class="e" marker-end="url(#m-a)"/>
    <line x1="370" y1="270" x2="370" y2="234" class="e-m d" marker-end="url(#m-m)"/>
    <line x1="470" y1="185" x2="493" y2="185" class="e-m d"/>
    <path d="M370 138 V128 H815 V136" class="e-m d" marker-end="url(#m-m)"/>
    <text x="720" y="122" class="tx">findings</text>

    <line x1="370" y1="368" x2="370" y2="406" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>
    <text x="380" y="392" class="tx">calls</text>
    <line x1="493" y1="319" x2="472" y2="319" class="e" marker-end="url(#m-a)"/>
    <line x1="595" y1="366" x2="595" y2="406" class="e" marker-end="url(#m-a)"/>
    <line x1="695" y1="455" x2="713" y2="455" class="e" marker-end="url(#m-a)"/>
    <line x1="815" y1="272" x2="815" y2="234" class="e" marker-end="url(#m-a)"/>
    <text x="823" y="256" class="tx">feedforward</text>
    <path d="M695 304 H706 V185 H713" class="e" marker-end="url(#m-a)"/>

    <line x1="695" y1="335" x2="978" y2="335" class="e" marker-end="url(#m-a)"/>
    <line x1="978" y1="305" x2="697" y2="305" class="e" marker-end="url(#m-a)"/>

    <path d="M1100 408 V200 H917" class="e" marker-end="url(#m-a)"/>
    <text x="1108" y="248" class="tx">chat history</text>
    <line x1="915" y1="455" x2="978" y2="455" class="e" marker-end="url(#m-a)"/>
    <text x="946" y="447" text-anchor="middle" class="tx">writes</text>

    <line x1="268" y1="455" x2="202" y2="455" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>
    <line x1="110" y1="406" x2="110" y2="306" class="e" marker-start="url(#m-a)" marker-end="url(#m-a)"/>

    <path d="M815 502 V546 H50 V257 H18" class="e-a d" marker-end="url(#m-h)"/>
    <text x="420" y="538" text-anchor="middle" class="ta">save_file() called directly, not as a tool</text>
  </svg>
  <a class="more corner-b" href="architecture.html#harness">The harness in detail →</a>
</figure>`,
});
