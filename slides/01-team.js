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
  <div class="card" style="font-size:clamp(13px, 1.1vw, 16px); line-height:1.4; padding:16px 20px; display:grid; gap:10px;">
    <h3 style="margin:0;">Tools</h3>
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">Blender</div>
      <ul style="gap:4px;">
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">execute_blender_code</b> — run Python to build &amp; edit 3D geometry</li>
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">get_scene_info / find_objects / measure_scene</b> — inspect &amp; measure scene</li>
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">render_camera_view</b> — render camera views for self-reflection</li>
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">save_file</b> — save the active <code>.blend</code> model</li>
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">search_api_docs / get_python_api_docs / search_manual_docs</b> — Blender docs lookup</li>
      </ul>
    </div>
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">Knowledge &amp; Files</div>
      <ul style="gap:4px;">
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">search_architecture_docs / list_* / render_*_page</b> — Building Regs RAG</li>
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">read_attachment / list_project_uploads / read_project_upload</b> — briefs &amp; files</li>
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">list_project_models / open_project_model / close_project_model</b> — model switcher</li>
      </ul>
    </div>
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">External</div>
      <ul style="gap:4px;">
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">geocode_address / get_site_buildings</b> — site location &amp; OSM footprints</li>
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">search_poly_haven_models / download_poly_haven_model</b> — 3D asset library</li>
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">web_search</b> — live web lookup</li>
      </ul>
    </div>
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">Harness</div>
      <ul style="gap:4px;">
        <li><b class="mono" style="font-size:1.12em; font-weight:700; color:var(--accent);">delegate</b> — dispatch subagent workers</li>
      </ul>
    </div>
  </div>
</div>`,
});
