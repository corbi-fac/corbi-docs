window.CorbiDeck.registerSlide({
  className: 'slide',
  html: `
<div class="eyebrow">1 / 3 · The team</div>
<h2 style="margin:0;">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 28" fill="none" role="img" aria-label="Corbi" style="height:clamp(36px, 4.5vw, 56px); width:auto; display:block;">
    <g transform="translate(0, 2)" fill="currentColor">
      <path fill-rule="evenodd" d="M14 2h6v4H10v12h10v4h-6A10 10 0 0 1 4 12A10 10 0 0 1 14 2Z" />
      <rect x="16" y="10" width="4" height="4" />
    </g>
    <text x="21.5" y="23.2" fill="currentColor" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="-0.6">
      o<tspan dx="0.1">r</tspan><tspan dx="0.6">b</tspan>
    </text>
    <rect x="58.1" y="10.8" width="3.1" height="12.4" fill="currentColor" />
    <rect x="57.65" y="4" width="4" height="4" fill="currentColor" />
  </svg>
</h2>
<p class="muted big" style="margin-top:-10px;">Architectural Design Partner</p>
<div class="cols">
  <div class="stack">
    <p class="big">Give it an architectural competition brief, sketch or prompt. Corbi builds the massing (model) in Blender, checks it, and changes what you ask it to change.</p>
    <p class="muted big">Anuj · Charles · Helen · Max · Victoria</p>
    <div class="card" style="font-size:clamp(15px, 1.35vw, 20px); line-height:1.45; padding:16px 20px;">
      <h3>What it does</h3>
      <ul style="gap:6px;">
        <li>reads PDF briefs, images and prompts</li>
        <li>builds 3D models</li>
        <li>Takes camera images of the model and self-reflects on what it sees</li>
        <li>measures and checks itself computationally</li>
        <li>looks up building regulations, does internet searches and looks up the physical location, as appropriate</li>
        <li>Handles iteration, with the architect asking for changes and Corbi making them</li>
        <li>Handles multiple projects, multiple chat sessions and models per project</li>
        <li>Saves and loads everything</li>
      </ul>
    </div>
  </div>
  <div class="card" style="font-size:clamp(13.5px, 1.15vw, 17px); line-height:1.45; padding:16px 20px; display:grid; gap:10px;">
    <h3 style="margin:0;">Tools</h3>
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">Harness</div>
      <ul style="gap:4px;">
        <li><b style="color:var(--accent);">Inspect &amp; measure the 3D scene</b> — read objects, tags &amp; dimensions</li>
        <li><b style="color:var(--accent);">Render camera views</b> — self-reflect on proportion &amp; lighting</li>
        <li><b style="color:var(--accent);">Save the active 3D model</b> — persist progress per version</li>
        <li><b style="color:var(--accent);">Delegate to subagents</b> — split tasks across parallel workers</li>
      </ul>
    </div>
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">Knowledge &amp; Files</div>
      <ul style="gap:4px;">
        <li><b style="color:var(--accent);">Search UK Building Regulations (RAG)</b> — retrieve rules &amp; diagrams</li>
        <li><b style="color:var(--accent);">Read briefs &amp; project files</b> — inspect uploaded PDFs &amp; images</li>
        <li><b style="color:var(--accent);">Switch project models</b> — list, open &amp; close saved versions</li>
      </ul>
    </div>
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">External</div>
      <ul style="gap:4px;">
        <li><b style="color:var(--accent);">Look up site &amp; map footprints</b> — geocode addresses &amp; OSM buildings</li>
        <li><b style="color:var(--accent);">Use Free 3D Models from PolyHaven</b> — search &amp; import assets</li>
        <li><b style="color:var(--accent);">Search the web</b> — look up planning policy &amp; standards</li>
      </ul>
    </div>
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">Blender</div>
      <ul style="gap:4px;">
        <li><b style="color:var(--accent);">Run Blender Python code</b> — build &amp; edit 3D geometry</li>
        <li><b style="color:var(--accent);">Search Blender API docs</b> — look up Blender Python syntax</li>
      </ul>
    </div>
  </div>
</div>`,
});
