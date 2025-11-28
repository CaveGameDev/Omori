/* patcher.js
   Adds a "Door Patcher" button that forcefully restores/recreates Doors on the current map
   using canonical data from MapsConfig when available. Auto-hides when the game container
   is removed.
*/
(function insertDoorPatcher() {
  if (document.getElementById('door-patcher')) return;

  const btn = document.createElement('button');
  btn.id = 'door-patcher';
  btn.type = 'button';
  btn.innerText = 'Door Patcher';
  btn.title = 'Restore/Recreate doors for the current room';
  btn.style.position = 'absolute';
  btn.style.left = 'calc(50% + 9vh)'; // sits to the right of existing collision-patcher visually
  btn.style.transform = 'translateX(-50%)';
  btn.style.bottom = '6.6vh';
  btn.style.zIndex = 55;
  btn.style.fontFamily = 'GameFont, sans-serif';
  btn.style.background = 'rgba(10,10,10,0.9)';
  btn.style.color = '#fff';
  btn.style.border = '0.35vh solid #fff';
  btn.style.outline = '0.12vh solid #000';
  btn.style.padding = '0.5vh 1vh';
  btn.style.borderRadius = '6px';
  btn.style.fontSize = '1.6vh';
  btn.style.cursor = 'pointer';
  btn.style.userSelect = 'none';
  btn.style.boxSizing = 'border-box';

  btn.addEventListener('click', () => {
    try {
      const ow = window.currentOverworld;
      if (!ow || !ow.map) return;
      const map = ow.map;
      const key = map._mapKey || '';

      // If we have a canonical map config, use it to recreate doors
      const canonical = (window.MapsConfig && window.MapsConfig[key]) ? window.MapsConfig[key] : null;

      // Helper to attempt to recreate a single door with a canonical config entry
      function ensureDoorExists(name, cfg) {
        try {
          if (!cfg) return;
          // If the door already exists and is a Doors instance, restore its properties
          if (map.gameObjects && map.gameObjects[name] && (map.gameObjects[name] instanceof Doors)) {
            const obj = map.gameObjects[name];
            // restore mapToChange/changeMap naming variety
            obj.mapToChange = cfg.changeMap || cfg.mapToChange || obj.mapToChange;
            obj.invisible = !!cfg.invisible;
            // restore sprite src & clear processed canvas to ensure visibility
            if (obj.sprite && obj.sprite.image) {
              try {
                if (cfg.src) obj.sprite.image.src = cfg.src;
                obj.sprite.processedCanvas = null;
              } catch (e) {}
            }
            obj.isOpening = false;
            obj.customAnimation = obj.defaultAnimation || "idle";
            return;
          }

          // Otherwise create a new Doors object at cfg coordinates
          if (!map.gameObjects) map.gameObjects = {};
          // determine x/y values: prefer numeric values (already in cfg as numbers) else utils.withGrid usage in canonical
          const x = (typeof cfg.x === 'number') ? cfg.x : (cfg.x || cfg.x === 0 ? cfg.x : undefined);
          const y = (typeof cfg.y === 'number') ? cfg.y : (cfg.y || cfg.y === 0 ? cfg.y : undefined);
          // If original canonical provided via MapsConfig it will be a Doors instance; attempt to extract its props
          let src = cfg.src || "./invisdoor.png";
          let changeMap = cfg.changeMap || cfg.changeMap || cfg.mapToChange || cfg.changeTo || null;
          let invisible = !!cfg.invisible;
          // If canonical included a Doors instance (rare in our loaded MapsConfig objects), try to read properties
          if (cfg instanceof Doors) {
            try {
              src = (cfg.sprite && cfg.sprite.image && cfg.sprite.image.src) ? cfg.sprite.image.src : src;
              changeMap = cfg.mapToChange || cfg.changeMap || changeMap;
              invisible = !!cfg.invisible;
            } catch (e) {}
          }

          // If coords missing but canonical map object holds door names mapped, attempt to create no-op
          if (x === undefined || y === undefined) return;

          // Create a new Doors object and insert under the same name
          map.gameObjects[name] = new Doors({
            x,
            y,
            src,
            changeMap,
            invisible: invisible
          });

          // Ensure triggers referencing this tile exist when canonical triggers present
          try {
            if (map.triggers && map.triggers[`${x},${y}`]) {
              // nothing to do - triggers already present
            } else if (canonical && canonical.triggers && canonical.triggers[`${x},${y}`]) {
              map.triggers = Object.assign({}, map.triggers || {}, { [`${x},${y}`]: canonical.triggers[`${x},${y}`] });
            }
          } catch (e) {}
        } catch (e) {}
      }

      // First pass: if canonical config exists, iterate its gameObjects and restore any Doors-like entries
      if (canonical && canonical.gameObjects) {
        Object.entries(canonical.gameObjects).forEach(([name, val]) => {
          // If canonical entry looks like a Doors instance (by constructor name or presence of changeMap), process it
          if (val && (val instanceof Doors || val.changeMap || val.mapToChange || (val.src && val.src.indexOf('door') !== -1) )) {
            ensureDoorExists(name, val);
          }
        });
      }

      // Second pass: as a fallback, scan current map.gameObjects and for any object that appears to be a door
      // but has a missing or transparent sprite, attempt to reset processedCanvas or recreate with invisdoor default.
      try {
        Object.entries(map.gameObjects || {}).forEach(([name, obj]) => {
          if (!obj) return;
          // If object is Doors, ensure sprite visible and flags restored
          if (obj instanceof Doors) {
            try {
              if (obj.sprite && obj.sprite.image) {
                // if sprite was hidden via tiny processedCanvas, clear it to reveal
                if (obj.sprite.processedCanvas && obj.sprite.processedCanvas.width === 1 && obj.sprite.processedCanvas.height === 1) {
                  obj.sprite.processedCanvas = null;
                }
                // if src seems broken, set to invisdoor fallback
                if (!obj.sprite.image.src) {
                  obj.sprite.image.src = './invisdoor.png';
                }
              } else if (obj.sprite && !obj.sprite.image) {
                // recreate sprite if missing
                obj.sprite = new Sprite({ src: './invisdoor.png', gameObject: obj });
              }
              obj.isOpening = false;
              obj.customAnimation = obj.defaultAnimation || "idle";
              obj.invisible = !!obj.invisible;
            } catch (e) {}
          }
        });
      } catch (e) {}

      // play small feedback
      try { window.SFX && window.SFX.MenuPress && window.SFX.MenuPress.play(); } catch (e) {}

    } catch (e) {
      console.warn("[DoorPatcher] failed", e);
    }
  });

  document.body.appendChild(btn);

  // auto-hide when game removed
  const mo = new MutationObserver(() => {
    const gameExists = !!document.querySelector('.game-container');
    const el = document.getElementById('door-patcher');
    if (!el) return;
    el.style.display = gameExists ? 'block' : 'none';
  });
  mo.observe(document.body, { childList: true, subtree: false });

})();