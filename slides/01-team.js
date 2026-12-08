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
<div class="cols">
  <div class="stack">
    <p class="big">Give it an architectural competition brief, sketch or prompt. Corbi builds the massing (model) in Blender, checks it, and changes what you ask it to change.</p>
    <p class="muted big">Anuj · Charles · Helen · Max · Victoria</p>
    <div class="card" style="font-size:clamp(13px, 1.05vw, 16px); padding:14px 18px;">
      <h3>What it does</h3>
      <ul style="gap:4px;">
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
  <div class="card" style="font-size:clamp(12px, 1vw, 15px); padding:14px 18px;">
    <h3>Tools we built</h3>
    <ul style="gap:4px;">
      <li><code>execute_blender_code</code> — run Python to build &amp; edit 3D geometry</li>
      <li><code>get_scene_info</code> / <code>find_objects</code> / <code>measure_scene</code> — inspect &amp; measure scene</li>
      <li><code>render_camera_view</code> — render camera views for self-reflection</li>
      <li><code>save_file</code> — save the active <code>.blend</code> model</li>
      <li><code>search_api_docs</code> / <code>get_python_api_docs</code> / <code>search_manual_docs</code> — Blender docs lookup</li>
      <li><code>geocode_address</code> / <code>get_site_buildings</code> — site location &amp; OSM footprints</li>
      <li><code>search_poly_haven_models</code> / <code>download_poly_haven_model</code> — 3D asset library</li>
      <li><code>search_architecture_docs</code> / <code>list_*</code> / <code>render_*_page</code> — Building Regs RAG</li>
      <li><code>read_attachment</code> / <code>list_project_uploads</code> / <code>read_project_upload</code> — briefs &amp; files</li>
      <li><code>list_project_models</code> / <code>open_project_model</code> / <code>close_project_model</code> — model switcher</li>
      <li><code>web_search</code> — live web lookup</li>
      <li><code>delegate</code> — dispatch subagent workers</li>
    </ul>
  </div>
</div>`,
});
