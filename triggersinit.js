class TriggersInit{
  constructor(state, ctx, canvas){
    this.ctx = ctx;
    this.canvas = canvas;
    this.state = state;
    this.doors = window.MapsConfig.HouseStairs.doors;
    this.interactionKey = "KeyZ";
    this.descriptionOn = false;

    // track space key toggle state to prevent repeated events
    this._spacePressed = false;
  }

  createOrCloseDescription(triggerText) {
    if (this.isProcessing) return;
    this.isProcessing = true;
    const container = document.getElementById('discript-wrapper');
    const description = document.querySelector('.discription');
    
    if (this.descriptionOn) {
        const textDiv = document.getElementById('text-div');
        const imgDiv = document.getElementById('img-div');
        if (textDiv) textDiv.innerHTML = '';
        if (imgDiv) imgDiv.innerHTML = '';
        description.classList.add('closing');
        description.addEventListener('animationend', () => {
            container.innerHTML = '';
            this.descriptionOn = false;
            this.state.map.overworld.directionInput.init(this.state);
        }, { once: true });
    } else {
        const pattern = `
        <div class="discription">
          <div id="text-div-wrap">
            <div id="text-div">${triggerText}</div>
          </div>
          
          <div id="img-div">
            <img id="pointer" src="./sprites/others/pointer.png"></img>
          </div>
        </div>
        `;

        container.innerHTML = pattern;
        this.descriptionOn = true;
        window.SFX.text.play();
        this.state.map.overworld.directionInput.deleteInputs(this.state);
    }

    setTimeout(() => {
        this.isProcessing = false;
    }, 100);
  }



  getTileInFront(direction, x, y){
		switch (direction) {
			case "up":    return { x, y: y - 32 };
			case "right": return { x: x + 32, y };
			case "down":  return { x, y: y + 32 };
			case "left":  return { x: x - 32, y };
			default:      return { x, y };
		}
	}

  onStepTrigger(x, y){
    const checkCord = `${x},${y}`;
    const currentTriggers = this.state.map.triggers;

    if (currentTriggers[checkCord]?.includes("onStepTrigger")) {
      const arr = this.state.map.triggers[checkCord];
      const newMap = arr ? arr[1] : undefined;

      // Special-case: COUCH_BOX handling
      if (newMap === 'COUCH_BOX') {
        this.handleCouchBox();
        return;
      }

      if(currentTriggers[checkCord]?.includes("noSFX")){
        this.noSFXUpdateMap(newMap);
      } else {
        this.updateMap(newMap);
      }
    }
  }

  onPressTrigger(x, y, direction){
    const frontTile = this.getTileInFront(direction, x, y);
    const frontTileKey = `${frontTile.x},${frontTile.y}`;
    const currentTriggers = this.state.map.triggers;
      
    
 
    if (currentTriggers[frontTileKey]?.includes("onPressTrigger")) {
      if (currentTriggers[frontTileKey]?.includes("changeMap")) {
        const arr = currentTriggers[frontTileKey];
        const newMap = arr ? arr[1] : undefined;
        const doors = Object.values(this.state.map.gameObjects).filter(obj => obj instanceof Doors);

        for (let door of doors) {
          if (door.x === frontTile.x && door.y === frontTile.y) {
            door.open();

            setTimeout(() => {
              this.updateMap(newMap);  
            }, 100);  
            return; 
          }
        }
        this.noSFXUpdateMap(newMap);
      }
      
      if (currentTriggers[frontTileKey]?.includes("info")) {
        const triggerText = currentTriggers[frontTileKey][2] 
        this.createOrCloseDescription(triggerText);
      }
    } 
  }
  
  
  checkTrigger(triggerType) {
    const x = this.state.map.gameObjects.Sunny.x;
    const y = this.state.map.gameObjects.Sunny.y;
    const direction = this.state.map.gameObjects.Sunny.direction;
   
    if(triggerType === 'onStepTrigger') {
      this.onStepTrigger(x, y)
    }

    if(triggerType === 'onPressTrigger') {
      this.onPressTrigger(x, y, direction)
    }
  }


  
  updateMap(newMap){
    this.state.map.overworld.directionInput.deleteInputs(this.state);
    this.canvas.style.transition = "opacity 0.6s";
    this.canvas.style.opacity = 0;
    window.SFX.doorEnter.play();

    // snapshot followers & wanderers so they can be restored into the next map
    try { if (typeof window._snapshotFollowers === "function") window._snapshotFollowers(this.state.map); } catch (e) {}
    try { if (typeof window._snapshotWanderers === "function") window._snapshotWanderers(this.state.map); } catch (e) {}

    setTimeout(() => {
      this.state.map.overworld.startMap(window.MapsConfig[newMap]);
      this.state.map.overworld.startTriggers();
      this.state.map.overworld.directionInput.init(this.state);

      // restore wanderers if any snapshot exists
      try { if (typeof window._restoreFollowers === "function") window._restoreFollowers(this.state.map.overworld.map); } catch (e) {}
      try { if (typeof window._restoreWanderers === "function") window._restoreWanderers(this.state.map.overworld.map); } catch (e) {}

      // Ensure backyard doors/walls are re-enabled when returning to backyard variants
      try { this.restoreBackyardDoorsIfNeeded(newMap); } catch (e) {}

      // Start a short-lived persistence watcher to recreate DoorBackToMain if other code removes it
      try { this.startBackyardDoorPersistenceWatcher(); } catch (e) {}

      window.SFX.doorExit.play();
      this.canvas.style.opacity = 1;
    }, 700); 
  }
  
  noSFXUpdateMap(newMap) {
    this.state.map.overworld.directionInput.deleteInputs(this.state);
    this.canvas.style.transition = "opacity 0.6s";
    this.canvas.style.opacity = 0;
  
    setTimeout(() => {
      this.state.map.overworld.startMap(window.MapsConfig[newMap]);
      this.state.map.overworld.startTriggers();
      this.state.map.overworld.directionInput.init(this.state);

      // Ensure backyard doors/walls are re-enabled when returning to backyard variants
      try { this.restoreBackyardDoorsIfNeeded(newMap); } catch (e) {}

      // Start a short-lived persistence watcher to recreate DoorBackToMain if other code removes it
      try { this.startBackyardDoorPersistenceWatcher(); } catch (e) {}

      this.canvas.style.opacity = 1;
    }, 700); 
  }

  // Start a short-lived watcher (1s) that ensures the BACKYARD1 DoorBackToMain (12,16) exists and has correct props.
  startBackyardDoorPersistenceWatcher() {
    try {
      // avoid creating multiple watchers
      if (this._backyardWatcherActive) return;
      this._backyardWatcherActive = true;

      const map = this.state.map.overworld.map;
      if (!map) {
        this._backyardWatcherActive = false;
        return;
      }

      const ensure = () => {
        try {
          // Only care when we're on BACKYARD maps (could be variants)
          const key = map._mapKey || '';
          if (!key || key.indexOf('BACKYARD1') === -1) return;

          // coordinates in pixels for tile 12,16
          const tx = utils.withGrid(12);
          const ty = utils.withGrid(16);

          // If gameObjects missing DoorBackToMain, recreate it
          if (!map.gameObjects || !map.gameObjects.DoorBackToMain) {
            map.gameObjects = map.gameObjects || {};
            map.gameObjects.DoorBackToMain = new Doors({
              x: tx,
              y: ty,
              src: "./invisdoor.png",
              changeMap: "BACKYARD1_A",
              invisible: false
            });
            // ensure triggers include the use of the door tile if triggers present
            if (map.triggers) {
              map.triggers[`${tx},${ty}`] = ['onPressTrigger', 'BACKYARD1_A', 'changeMap', 'door'];
            }
          } else {
            // ensure properties match canonical config (mapToChange/src/invisible) to recover from being toggled
            const obj = map.gameObjects.DoorBackToMain;
            if (obj instanceof Doors) {
              obj.mapToChange = "BACKYARD1_A";
              obj.invisible = !!obj.invisible; // don't forcibly override visibility flag, but restore src & processedCanvas
              try {
                if (obj.sprite && obj.sprite.image) {
                  obj.sprite.image.src = "./invisdoor.png";
                  obj.sprite.processedCanvas = null;
                }
                obj.isOpening = false;
                obj.customAnimation = obj.defaultAnimation || "idle";
              } catch (e) {}
            }
          }
        } catch (e) {}
      };

      // run a few times over short interval to out-race concurrent code that might remove the door
      ensure();
      const iv1 = setTimeout(ensure, 0);
      const iv2 = setTimeout(ensure, 60);
      const iv3 = setTimeout(ensure, 180);
      const iv4 = setTimeout(ensure, 420);
      // final cleanup after 700ms
      setTimeout(() => {
        try {
          clearTimeout(iv1); clearTimeout(iv2); clearTimeout(iv3); clearTimeout(iv4);
        } catch (e) {}
        this._backyardWatcherActive = false;
      }, 700);
    } catch (e) {
      this._backyardWatcherActive = false;
    }
  }

  // Restore/enable BACKYARD1 doors and collisions when returning from treehouse
  restoreBackyardDoorsIfNeeded(newMap) {
    // Only act when loading a backyard variant that should re-enable doors
    if (!newMap || (newMap !== 'BACKYARD1' && newMap !== 'BACKYARD1_A' && newMap !== 'BACKYARD1_B')) return;

    try {
      const activeMap = this.state.map.overworld.map;
      if (!activeMap) return;

      // Reapply walls from canonical MapsConfig.BACKYARD1 (ensures collisions re-enabled)
      const canonical = window.MapsConfig && window.MapsConfig.BACKYARD1;
      if (canonical && canonical.walls) {
        // clear current walls and copy canonical set to ensure disabled bits are restored
        activeMap.walls = Object.assign({}, canonical.walls);
      }

      // Ensure DoorTree1 and DoorTree2 exist on the active map (recreate if missing)
      const ensureDoor = (keyName, cfg) => {
        if (!activeMap.gameObjects[keyName]) {
          activeMap.gameObjects[keyName] = new Doors(cfg);
        } else {
          // if exists but had its sprite/process toggled earlier, ensure mapToChange and invisible flags are correct
          const obj = activeMap.gameObjects[keyName];
          if (obj instanceof Doors) {
            obj.mapToChange = cfg.changeMap;
            // restore canonical visibility: if canonical requests visible doors, ensure sprite uses real texture
            if (cfg.src && obj.sprite && obj.sprite.image) {
              try {
                obj.sprite.image.src = cfg.src;
                // clear any tiny transparent processedCanvas that previously hid the door
                obj.sprite.processedCanvas = null;
              } catch (e) {}
            }
            // reset the invisible flag to canonical setting
            obj.invisible = !!cfg.invisible;
            // force doors back to a closed/idle state (prevent stuck-opening)
            try {
              obj.isOpening = false;
              obj.customAnimation = obj.defaultAnimation || "idle";
            } catch (e) {}
          }
        }
      };

      // canonical coordinates match MapsConfig: tiles (13,11) and (13,12)
      const doorCfg1 = {
        x: utils.withGrid(13),
        y: utils.withGrid(11),
        src: "./invisdoor.png",
        changeMap: "MAP393",
        invisible: true
      };
      const doorCfg2 = {
        x: utils.withGrid(13),
        y: utils.withGrid(12),
        src: "./invisdoor.png",
        changeMap: "MAP393",
        invisible: true
      };

      ensureDoor('DoorTree1', doorCfg1);
      ensureDoor('DoorTree2', doorCfg2);

      // Ensure the DoorBackToMain at tile 12,16 is restored (used by BACKYARD1_A -> BACKYARD1)
      const doorBackToMainCfg = {
        x: utils.withGrid(12),
        y: utils.withGrid(16),
        // use invisdoor texture but keep it visible here (canonical variant may want it shown)
        src: "./invisdoor.png",
        changeMap: "BACKYARD1",
        invisible: false
      };
      ensureDoor('DoorBackToMain', doorBackToMainCfg);

      // Extra safeguard: if other map-swap logic removes this door right after restore,
      // re-add it once more on the next macrotask to prevent race-deletions caused by other code.
      setTimeout(() => {
        try {
          if (!activeMap.gameObjects || !activeMap.gameObjects.DoorBackToMain) {
            activeMap.gameObjects = activeMap.gameObjects || {};
            activeMap.gameObjects.DoorBackToMain = new Doors(doorBackToMainCfg);
          } else {
            // ensure the existing object has correct properties
            const obj = activeMap.gameObjects.DoorBackToMain;
            if (obj instanceof Doors) {
              obj.mapToChange = doorBackToMainCfg.changeMap;
              obj.invisible = !!doorBackToMainCfg.invisible;
              if (obj.sprite && obj.sprite.image) {
                obj.sprite.image.src = doorBackToMainCfg.src;
                obj.sprite.processedCanvas = null;
              }
              obj.isOpening = false;
              obj.customAnimation = obj.defaultAnimation || "idle";
            }
          }
        } catch (e) {}
      }, 0);

      // If canonical requests a reset of door animation/state, enforce all door objects to idle/closed
      if (canonical && canonical.resetDoorsOnRestore) {
        try {
          Object.values(activeMap.gameObjects).forEach(o => {
            if (o instanceof Doors) {
              try {
                // ensure visible texture (if canonical provides doorsSrc)
                if (canonical.doorsSrc && o.sprite && o.sprite.image) {
                  o.sprite.image.src = canonical.doorsSrc;
                }
                o.isOpening = false;
                o.customAnimation = o.defaultAnimation || "idle";
                // clear any processedCanvas that made the door invisible
                if (o.sprite) o.sprite.processedCanvas = null;
              } catch (e) {}
            }
          });
        } catch (e) {}
      }

      // If the active map is BACKYARD1_B or BACKYARD1_A we might want to ensure triggers are present.
      // Copy triggers from canonical BACKYARD1 so onStep/onPress will work.
      if (canonical && canonical.triggers) {
        activeMap.triggers = Object.assign({}, canonical.triggers);
      }
    } catch (e) {
      // soft-fail: don't block map load if restore fails
      console.warn("restoreBackyardDoorsIfNeeded failed", e);
    }
  }

  // add helper to handle the couch box special behavior
  handleCouchBox() {
    try {
      const map = this.state.map;
      const sunny = map.gameObjects.Sunny;
      if (!sunny) return;

      const withinBox = (px, py) => {
        // couch box tiles: x 51..53, y 20 (tile coords)
        const tx = px / 32, ty = py / 32;
        return (tx >= 51 && tx <= 53 && ty === 20);
      };

      // if player not inside (shouldn't happen), do nothing
      if (!withinBox(sunny.x, sunny.y)) return;

      // reuse the toggle logic but ensure it's applied only when inside box
      this._applySitState(map, sunny, withinBox);
    } catch (e) {
      console.warn("handleCouchBox error", e);
    }
  }

  // Toggle sit state explicitly (can be called from input)
  toggleSit() {
    try {
      const map = this.state.map;
      if (!map || !map.gameObjects || !map.gameObjects.Sunny) return;
      const sunny = map.gameObjects.Sunny;

      // If a couch watcher is active, treat this as a request to exit sit state
      if (map._couchState && map._couchState.watcher) {
        // force restore immediately
        try {
          if (map._couchState.originalSrc) {
            sunny.sprite.fullImageMode = false;
            sunny.sprite.image.src = map._couchState.originalSrc;
            sunny.sprite.processedCanvas = null;
            sunny.sprite.sitScale = undefined;
          }
        } catch (e) {}
        try {
          clearInterval(map._couchState.watcher);
        } catch (e) {}
        map._couchState.watcher = null;
        map._couchState = null;
        return;
      }

      // Otherwise, apply sit state regardless of position.
      // create minimal withinBox function that always returns true (so _applySitState won't reverse out)
      const alwaysInside = () => true;
      this._applySitState(map, sunny, alwaysInside);
    } catch (e) {
      console.warn("toggleSit error", e);
    }
  }

  // internal helper used by both handleCouchBox and toggleSit - applies sit sprite and watcher
  _applySitState(map, sunny, insideCheck) {
    try {
      if (!sunny) return;

      // determine player's current sprite filename
      const src = (sunny.sprite && sunny.sprite.image && sunny.sprite.image.src) ? sunny.sprite.image.src : "";
      const filename = src.split('/').pop();

      // If character is neither sunny.png nor bagel.png, block and return (do not allow sit)
      if (!(filename && (filename.toLowerCase().includes('sunny.png') || filename.toLowerCase().includes('bagel.png')))) {
        // move player back one tile opposite to their facing direction to simulate blocked collision
        const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' }[sunny.direction] || 'down';
        const np = utils.nextPosition(sunny.x, sunny.y, opposite);
        sunny.x = np.x;
        sunny.y = np.y;
        sunny.targetX = np.x;
        sunny.targetY = np.y;
        return;
      }

      // Save original info on map so we can restore later
      if (!map._couchState) {
        map._couchState = {
          originalSrc: src,
          watcher: null,
        };
      }

      // set forced facing down
      sunny.direction = 'down';

      // Replace sprite to sit image for Sunny or Bagel
      const isSunny = filename.toLowerCase().includes('sunny.png');
      const isBagel = filename.toLowerCase().includes('bagel.png');

      // determine sit image path
      let sitPath = null;
      if (isSunny) sitPath = './sit/sunny_sit.png';
      else if (isBagel) sitPath = './sit/Bagel_sit.png';

      if (sitPath) {
        try {
          // set sprite to use the entire sit image and force reprocessing
          sunny.sprite.fullImageMode = true;
          sunny.sprite.image.src = sitPath;
          sunny.sprite.processedCanvas = null; // allow sprite to reprocess (Sprite will attempt to create processedCanvas on load)
          // scale sit image down: Sunny (0.6) vs Bagel (0.7)
          if (isSunny) sunny.sprite.sitScale = 0.4;
          else if (isBagel) sunny.sprite.sitScale = 0.7;
          else sunny.sprite.sitScale = 0.5;
        } catch (e) {}
      }

      // If watcher already exists, do nothing; otherwise create one to monitor when player leaves the box
      if (map._couchState && map._couchState.watcher) return;

      // start a short interval to enforce facing-down and detect exit; if insideCheck is always true (toggleSit), leaving requires toggle
      map._couchState.watcher = setInterval(() => {
        try {
          // keep forcing direction while inside
          sunny.direction = 'down';

          // if using actual couch box behavior, and player has left box, restore original sprite and stop watcher
          if (insideCheck !== null && typeof insideCheck === 'function' && insideCheck !== (() => true)) {
            if (!insideCheck(sunny.x, sunny.y)) {
              // restore original sprite src if present
              if (map._couchState.originalSrc) {
                try {
                  // Restore to original mode (frame-based) and image, and allow reprocessing
                  sunny.sprite.fullImageMode = false;
                  sunny.sprite.image.src = map._couchState.originalSrc;
                  sunny.sprite.processedCanvas = null;
                  sunny.sprite.sitScale = undefined;
                } catch (e) {}
              }
              try {
                clearInterval(map._couchState.watcher);
              } catch (e) {}
              map._couchState.watcher = null;
              map._couchState = null;
            }
          }
          // if insideCheck is a toggle (always true), we only leave when toggleSit() is called again
        } catch (e) {}
      }, 120);
    } catch (e) {
      console.warn("_applySitState error", e);
    }
  }
}
