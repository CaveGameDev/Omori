/* 
  tp.js
  Adds a small teleport test menu (middle-right) with preset buttons:
  - STREET
  - Basil_Street
  - CROSSROADS
  - Basil_House

  Buttons will attempt a safe map swap by using currentOverworld.startMap and re-initializing triggers/direction input.
*/

(function insertTpMenu() {
  if (document.getElementById('tp-test-menu')) return;

  const html = `
    <div id="tp-test-menu" aria-hidden="true">
      <div id="tp-title">TP Test</div>
      <div id="tp-buttons">
        <button data-map="STREET">Street</button>
        <button data-map="Basil_Street">Basil Street</button>
        <button data-map="CROSSROADS">Crossroads</button>
        <button data-map="Basil_House">Basil House</button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', html);

  // simple styles scoped to this menu
  const style = document.createElement('style');
  style.id = 'tp-test-menu-style';
  style.textContent = `
    #tp-test-menu {
      position: absolute;
      right: 1.2vh;
      top: 40%;
      transform: translateY(-50%);
      z-index: 80;
      background: rgba(0,0,0,0.85);
      border: 0.4vh solid #fff;
      outline: 0.12vh solid #000;
      padding: 0.6vh;
      width: 11.5vh;
      box-sizing: border-box;
      font-family: GameFont, sans-serif;
      color: #fff;
      user-select: none;
      display: flex;
      flex-direction: column;
      gap: 0.6vh;
      align-items: stretch;
    }
    #tp-test-menu #tp-title {
      font-weight: bold;
      text-align: center;
      font-size: 1.2vh;
      margin-bottom: 0.2vh;
    }
    #tp-test-menu #tp-buttons { display:flex; flex-direction: column; gap: 0.4vh; }
    #tp-test-menu button {
      background: #0a0a0a;
      color: #fff;
      border: 0.12vh solid rgba(255,255,255,0.12);
      padding: 0.4vh;
      font-size: 1.2vh;
      cursor: pointer;
      text-align: center;
      border-radius: 2px;
    }
    #tp-test-menu button:active { transform: scale(0.98); }
  `;
  document.head.appendChild(style);

  // helper to perform safe teleport
  async function teleportTo(mapKey) {
    try {
      if (!window.currentOverworld || !window.MapsConfig || !window.MapsConfig[mapKey]) {
        console.warn('[TP] Overworld or map not ready:', mapKey);
        return;
      }
      const ow = window.currentOverworld;
      const canvas = ow.canvas;

      // brief fade-out (non-blocking) for visual clarity
      try {
        canvas.style.transition = "opacity 0.5s";
        canvas.style.opacity = 0;
      } catch (e) {}

      // snapshot followers/wanderers if helpers exist to preserve state
      try { if (typeof window._snapshotFollowers === "function") window._snapshotFollowers(ow.map); } catch (e) {}
      try { if (typeof window._snapshotWanderers === "function") window._snapshotWanderers(ow.map); } catch (e) {}

      // small delay to allow css fade to run
      setTimeout(() => {
        try {
          // start the requested map and re-init triggers + direction input
          ow.startMap(window.MapsConfig[mapKey]);
          ow.startTriggers(); 
          // ensure DirectionInput exists and is initialized
          try { ow.startDirectionInput(); } catch (e) { /* fallback below */ }

          // if the newly started map requires the directionInput init with state object, call similarly to other code
          try {
            if (ow.directionInput && typeof ow.directionInput.init === "function") {
              ow.directionInput.init({ map: ow.map });
            }
          } catch (e) {}

          // restore wanderers/followers into map if provided
          try { if (typeof window._restoreWanderers === "function") window._restoreWanderers(ow.map); } catch (e) {}
          try { if (typeof window._restoreFollowers === "function") window._restoreFollowers(ow.map); } catch (e) {}

          // fade back in
          try { canvas.style.opacity = 1; } catch (e) {}
          console.info('[TP] teleported to', mapKey);
        } catch (e) {
          console.warn('[TP] teleport failed', e);
          try { canvas.style.opacity = 1; } catch (ee) {}
        }
      }, 250);
    } catch (e) {
      console.warn('[TP] error', e);
    }
  }

  // wire up buttons; support clicks even if created before game starts (they will warn)
  const menu = document.getElementById('tp-test-menu');
  menu.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-map]');
    if (!btn) return;
    const mapKey = btn.getAttribute('data-map');
    teleportTo(mapKey);
  });

  // optional: hide on small screens where it might overlap mobile controls
  function updateVisibility() {
    const w = window.innerWidth || document.documentElement.clientWidth;
    const el = document.getElementById('tp-test-menu');
    if (!el) return;
    if (w < 900) el.style.display = 'none';
    else el.style.display = '';
  }
  updateVisibility();
  window.addEventListener('resize', updateVisibility);
})();