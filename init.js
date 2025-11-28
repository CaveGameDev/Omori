const disclamer = document.getElementById('disclamer');
const disclamerButton = document.getElementById('d-button');
const disclamerText = document.getElementById('d-text');

disclamerButton.addEventListener("click", () => {
	disclamer.style.animation = '1s fading-bc-rev forwards';
	disclamerText.style.animation = '1s fading-rev forwards';
	disclamerButton.style.animation = '1s fading-rev forwards';
	setTimeout(() => {
		disclamer.remove();
		window.SFX.Title.play();
	},1000)
})


const menu = document.getElementById('menu')
const playButton = document.getElementById('m-button');
const gameCan = `
<div id="game-containe-wrap">
  <div class="game-container">
    <div id="discript-wrapper"></div>
    <canvas class="game-canvas" width="480" height="640"></canvas>
  </div>
</div>
`;
let pressed = false;


playButton.addEventListener("click", () => {
	if(pressed === false){
		pressed	= true;

		document.body.insertAdjacentHTML('afterbegin', `<div id="black-screen"></div>`);

		setTimeout(() => {
			document.body.insertAdjacentHTML('afterbegin', gameCan);
			document.body.style.backgroundImage = 'none';
			document.body.style.overflow = "hidden";
	
			window.SFX.Title.pause();
			window.SFX.Title.currentTime = 0;
	
			menu.remove();

      // reveal the character selector now that the game is starting
      const charSel = document.getElementById('char-select');
      if (charSel) {
        charSel.style.display = 'flex';
      }

			initGame()
		},3000)
	}
})

const menuButtons = document.getElementsByClassName('m-button')


Array.from(menuButtons).forEach(button => {
	button.addEventListener("mouseenter", () => {
		window.SFX.MenuHover.play();
	});

	button.addEventListener("click", () => {
		window.SFX.MenuPress.play();
	});
});

window.addEventListener('keydown', function(event) {
  if (event.key === "ArrowUp" || event.key === "ArrowDown" || event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
  }
});

const guide = document.getElementById('guide')
guide.addEventListener('mouseenter', () => {
	const guideWrapper = document.getElementById('guide-info-wrap')
	const guide = `
	<div id="guide-info">
    <img src="./sprites/others/guide.png" alt="#" draggable="false">
  </div>
	`
	window.SFX.MenuHover.play();
	guideWrapper.insertAdjacentHTML('afterbegin', guide)
});

guide.addEventListener('mouseleave', () => {
  const guideInfo = document.getElementById('guide-info');
  guideInfo.style.animation = 'none';
  guideInfo.offsetHeight; 

  guideInfo.style.animation = 'slideUp 0.5s forwards'; 

  setTimeout(() => {
    guideInfo.remove();
  }, 500); 
});


function sunnyAnimation() {
	const sunnySpriteDiv = document.getElementById('sunny-sprite');
	const img = sunnySpriteDiv.getElementsByTagName('img')[0];

	const frame1 = './sprites/others/Sunny-menu/Sunny-menu-1.png';
	const frame2 = './sprites/others/Sunny-menu/Sunny-menu-2.png';
	const frame3 = './sprites/others/Sunny-menu/Sunny-menu-3.png';

	const frames = [frame1, frame2, frame3];
	let currentFrame = 0;
	
	function cyclicFunction() {
		currentFrame = (currentFrame + 1) % frames.length; 
    img.src = frames[currentFrame]; 
	}
	setInterval(cyclicFunction, 400);
}


function titleAnimation() {
	const titleanimDiv = document.getElementById('title-anim');
	const img = titleanimDiv.getElementsByTagName('img')[0];

	const frame1 = './sprites/others/title-menu/title-menu-anim-1.png';
	const frame2 = './sprites/others/title-menu/title-menu-anim-2.png';
	const frame3 = './sprites/others/title-menu/title-menu-anim-3.png';

	const frames = [frame1, frame2, frame3];
	let currentFrame = 0;
	
	function cyclicFunction() {
		currentFrame = (currentFrame + 1) % frames.length; 
    img.src = frames[currentFrame]; 
	}
	setInterval(cyclicFunction, 350);
}

sunnyAnimation()
titleAnimation()

function resetGame(startConfig = {}) {
  try {
    // 1. Clean up existing overworld instance if present
    if (window.currentOverworld) {
      // Clear game objects, input listeners, and overworld reference
      if (window.currentOverworld.directionInput && typeof window.currentOverworld.directionInput.deleteInputs === 'function') {
        window.currentOverworld.directionInput.deleteInputs({ map: window.currentOverworld.map });
      }
      window.currentOverworld.map.overworld = null;
      window.currentOverworld.map = null;
      window.currentOverworld = null;
    }
    
    // 2. Clear transient state variables (followers/wanderers state, trail, etc.)
    window._followerNPCs = [];
    window._playerTrail = [];
    window._lastPlayerPos = { x: null, y: null };
    window._playerMovedSinceFollowersUpdate = true;
    window._wanderers = [];
    window._wanderState = {};
    window._wanderRandomizer = {};

    // Helper to safely clone map configuration, avoiding circular references in GameObjects
    const _safeMapClone = (templateConfig, mapKey) => {
        const clonedConfig = {
            lowerSrc: templateConfig.lowerSrc,
            upperSrc: templateConfig.upperSrc,
            doorsSrc: templateConfig.doorsSrc,
            resetDoorsOnRestore: templateConfig.resetDoorsOnRestore,
            walls: JSON.parse(JSON.stringify(templateConfig.walls || {})),
            triggers: JSON.parse(JSON.stringify(templateConfig.triggers || {})),
            gameObjects: {},
            _mapKey: mapKey
        };

        if (templateConfig.gameObjects) {
          Object.entries(templateConfig.gameObjects).forEach(([key, obj]) => {
            if (obj instanceof Person) {
              // Re-create Person instance based on necessary properties from the *template* instance
              clonedConfig.gameObjects[key] = new Person({
                isPlayerControled: obj.isPlayerControled,
                x: obj.x, // Use coordinates from the template object
                y: obj.y,
                src: obj.sprite.image.src,
                direction: obj.direction,
                offsetY: obj.offsetY,
                isRemote: obj.isRemote,
                remoteSmoothingSpeed: obj.remoteSmoothingSpeed,
              });
            } else if (obj instanceof Doors) {
              // Re-create Doors instance based on necessary properties from the *template* instance
              clonedConfig.gameObjects[key] = new Doors({
                x: obj.x,
                y: obj.y,
                src: obj.sprite.image.src,
                changeMap: obj.mapToChange,
                invisible: obj.invisible,
              });
            } else {
              // Copy other game objects directly (assuming they are primitive or safely cloneable)
              clonedConfig.gameObjects[key] = obj; 
            }
          });
        }
        return clonedConfig;
    };


    // 3. Determine starting map configuration
    const mapKey = startConfig.mapKey || 'SunnyRoom';
    const config = window.MapsConfig[mapKey];
    let mapConfigToUse;

    if (!config) {
        console.error(`MapConfig for ${mapKey} not found. Defaulting to SunnyRoom.`);
        const sunnyConfig = window.MapsConfig['SunnyRoom'];
        if (!sunnyConfig) return; 
        
        mapConfigToUse = _safeMapClone(sunnyConfig, 'SunnyRoom');
        
        // Reset player position to SunnyRoom default
        if (mapConfigToUse.gameObjects.Sunny) {
             mapConfigToUse.gameObjects.Sunny.x = utils.withGrid(4);
             mapConfigToUse.gameObjects.Sunny.y = utils.withGrid(3);
        }
        
        startConfig.src = startConfig.src || window.selectedChar;
        if (startConfig.src && mapConfigToUse.gameObjects.Sunny) mapConfigToUse.gameObjects.Sunny.sprite.image.src = startConfig.src;

    } else {
      // Ensure we are operating on a fresh copy of the map config for Sunny object manipulation
      mapConfigToUse = _safeMapClone(config, mapKey);
      
      // Override Sunny's position and direction if provided in startConfig
      if (mapConfigToUse.gameObjects.Sunny) {
          const sunnyObj = mapConfigToUse.gameObjects.Sunny;
          if (startConfig.x !== undefined) sunnyObj.x = startConfig.x;
          if (startConfig.y !== undefined) sunnyObj.y = startConfig.y;
          if (startConfig.direction !== undefined) sunnyObj.direction = startConfig.direction;
          if (startConfig.src !== undefined) sunnyObj.sprite.image.src = startConfig.src;
          
          // Reset sit state if it was active (ensure sprite structure exists for safety)
          sunnyObj.sprite.fullImageMode = false;
          sunnyObj.sprite.sitScale = undefined;
      }
    }


    // 4. Initialize new Overworld instance
    const gameContainer = document.querySelector('.game-container');
    if (!gameContainer) return;

    const overworld = new Overworld({
      element: gameContainer
    });
    
    overworld.startMap(mapConfigToUse);
    overworld.startTriggers();
    overworld.startDirectionInput();
    
    // Ensure direction input is fully initialized after map loads
    try { 
        if (overworld.directionInput && typeof overworld.directionInput.init === "function") {
            overworld.directionInput.init({ map: overworld.map });
        }
    } catch (e) {}

    // 5. Start game loop
    // Overworld.startGameLoop handles loop initiation and ensures a single loop runs
    overworld.startGameLoop();
    window.gameLoopRunning = true;

    // 6. Restore music if needed
    window.SFX.House.play();

    // After reset, ensure player sprite is correct based on global selection
    if (window.selectedChar && overworld.map && overworld.map.gameObjects.Sunny) {
        overworld.map.gameObjects.Sunny.sprite.image.src = window.selectedChar;
        overworld.map.gameObjects.Sunny.sprite.processedCanvas = null;
    }
  } catch (e) {
    console.error("Game reset failed:", e);
  }
}


function initGame() {

	// default selected character (path)
	window.selectedChar = window.selectedChar || './sprites/chars/sunny.png';

	// ensure a stable local client id for this tab (used for presence)
	window.localClientId = window.localClientId || (window.location.hash ? window.location.hash.slice(1) : Math.random().toString(36).slice(2,8));

	// Create character selector UI options
	setupCharSelector();

  // add NPC control UI (dynamically so HTML stays minimal)
  (function insertNpcControl() {
    // Followers temporarily disabled: no UI inserted.
    return;
  })();

  // add Wanderer control UI in bottom-left
  (function insertWanderControl() {
    if (document.getElementById('wander-control')) return;
    const html = `
      <div id="wander-control">
        <div class="wander-count">Wanderers: <span id="wander-count-num">0</span></div>
        <div class="wander-buttons">
          <div class="wander-btn" id="wander-add">WANDER</div>
          <div class="wander-btn" id="wander-remove">-</div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    document.getElementById('wander-add').addEventListener('click', () => {
      addWanderingNPC();
      window.SFX.MenuPress.play();
    });
    document.getElementById('wander-remove').addEventListener('click', () => {
      removeWanderingNPC();
      window.SFX.MenuPress.play();
    });
  })();

  // Mobile controls: simple dpad + Z button (inserted once)
  (function insertMobileControls() {
    if (document.getElementById('mobile-controls')) return;
    const html = `
      <div id="mobile-controls" aria-hidden="true">
        <div id="dpad" role="group" aria-label="D-Pad">
          <div class="dpad-btn" data-dir="up-left" style="visibility:hidden;"></div>
          <div class="dpad-btn" data-dir="up">▲</div>
          <div class="dpad-btn" data-dir="up-right" style="visibility:hidden;"></div>

          <div class="dpad-btn" data-dir="left">◀</div>
          <div class="dpad-btn center"></div>
          <div class="dpad-btn" data-dir="right">▶</div>

          <div class="dpad-btn" data-dir="down-left" style="visibility:hidden;"></div>
          <div class="dpad-btn" data-dir="down">▼</div>
          <div class="dpad-btn" data-dir="down-right" style="visibility:hidden;"></div>
        </div>
        <div id="btn-z">Z</div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    // helpers to manage heldDirections safely
    function holdDirection(dir) {
      try {
        const di = window.currentOverworld && window.currentOverworld.directionInput;
        if (!di) return;
        // add to front if not present
        if (!di.heldDirections) di.heldDirections = [];
        if (di.heldDirections.indexOf(dir) === -1) di.heldDirections.unshift(dir);
      } catch (e) {}
    }
    function releaseDirection(dir) {
      try {
        const di = window.currentOverworld && window.currentOverworld.directionInput;
        if (!di || !di.heldDirections) return;
        const idx = di.heldDirections.indexOf(dir);
        if (idx > -1) di.heldDirections.splice(idx, 1);
      } catch (e) {}
    }

    // map dpad data-dir values to directions used by DirectionInput
    const dirMap = {
      up: 'up',
      down: 'down',
      left: 'left',
      right: 'right'
    };

    // attach touch events for dpad buttons
    const dpadButtons = document.querySelectorAll('#dpad .dpad-btn');
    dpadButtons.forEach(btn => {
      const d = btn.dataset.dir;
      if (!d || !dirMap[d]) return;
      // prevent default gestures
      btn.addEventListener('touchstart', (ev) => {
        ev.preventDefault();
        holdDirection(dirMap[d]);
      }, { passive: false });

      btn.addEventListener('touchend', (ev) => {
        ev.preventDefault();
        releaseDirection(dirMap[d]);
      }, { passive: false });

      // support mouse for debugging in iframe
      btn.addEventListener('mousedown', (ev) => {
        ev.preventDefault();
        holdDirection(dirMap[d]);
      });
      document.addEventListener('mouseup', () => releaseDirection(dirMap[d]));
    });

    // Z button triggers interact (calls TriggersInit)
    const zBtn = document.getElementById('btn-z');
    if (zBtn) {
      const doInteract = () => {
        try {
          const ow = window.currentOverworld;
          if (!ow || !ow.map) return;
          if (ow.TriggersInit) {
            ow.TriggersInit.checkTrigger('onPressTrigger');
          } else if (ow.map && ow.map.TriggersInit) {
            ow.map.TriggersInit.checkTrigger('onPressTrigger');
          }
        } catch (e) {}
      };
      zBtn.addEventListener('touchstart', (ev) => { ev.preventDefault(); doInteract(); }, { passive: false });
      zBtn.addEventListener('mousedown', (ev) => { ev.preventDefault(); doInteract(); });
    }

    // safety: on touchcancel or touchmove outside, clear held directions to avoid stuck inputs
    window.addEventListener('touchcancel', () => {
      try {
        const di = window.currentOverworld && window.currentOverworld.directionInput;
        if (di && di.heldDirections) di.heldDirections.length = 0;
      } catch (e) {}
    }, { passive: true });

    // if the screen resizes and the game canvas is removed, ensure mobile controls are hidden automatically
    const observer = new MutationObserver(() => {
      const gameExists = !!document.querySelector('.game-container');
      const controls = document.getElementById('mobile-controls');
      if (controls) controls.style.display = gameExists ? '' : 'none';
    });
    observer.observe(document.body, { childList: true, subtree: false });
  })();

  // Collision patcher button - restores doors and canonical walls when sitting/other code disabled them
  (function insertCollisionPatcher() {
    if (document.getElementById('collision-patcher')) return;
    const btn = document.createElement('button');
    btn.id = 'collision-patcher';
    btn.type = 'button';
    btn.innerText = 'Collision Patcher';
    btn.title = 'Restore doors and collisions';
    btn.addEventListener('click', () => {
      try {
        const ow = window.currentOverworld;
        if (!ow || !ow.map) return;
        const map = ow.map;

        // Re-enable walls from canonical MapsConfig if available
        try {
          const key = map._mapKey || '';
          const canonical = (window.MapsConfig && window.MapsConfig[key]) ? window.MapsConfig[key] : null;
          if (canonical && canonical.walls) {
            map.walls = Object.assign({}, canonical.walls);
          }
        } catch (e) {}

        // Iterate gameObjects and restore Doors' visual/flags
        try {
          Object.values(map.gameObjects).forEach(obj => {
            if (obj instanceof Doors) {
              try {
                // restore sprite to original src if it exists on config; otherwise clear processedCanvas to reveal
                if (obj.sprite) {
                  if (obj.sprite.image && obj.sprite.image.src && (obj.sprite.image.src.indexOf('invisdoor.png') !== -1)) {
                    // ensure invisdoor stays as src if intended, but ensure processedCanvas doesn't hide it unless intended
                    obj.sprite.processedCanvas = null;
                  } else {
                    // clear any tiny transparent processedCanvas
                    obj.sprite.processedCanvas = null;
                  }
                }
                // reset state flags
                obj.invisible = !!obj.invisible; // don't forcibly flip canonical invisible toggle
                obj.isOpening = false;
                obj.customAnimation = obj.defaultAnimation || "idle";
              } catch (e) {}
            }
          });
        } catch (e) {}

        // Extra: restore any special BACKYARD door entries via TriggersInit helper if present
        try {
          if (ow.TriggersInit && typeof ow.TriggersInit.restoreBackyardDoorsIfNeeded === 'function') {
            ow.TriggersInit.restoreBackyardDoorsIfNeeded(map._mapKey || '');
          }
        } catch (e) {}

        // small feedback: play MenuPress SFX
        try { window.SFX && window.SFX.MenuPress && window.SFX.MenuPress.play(); } catch (e) {}
      } catch (e) {}
    });

    document.body.appendChild(btn);

    // auto-hide when game removed
    const mo = new MutationObserver(() => {
      const gameExists = !!document.querySelector('.game-container');
      const el = document.getElementById('collision-patcher');
      if (!el) return;
      el.style.display = gameExists ? 'block' : 'none';
    });
    mo.observe(document.body, { childList: true, subtree: false });
  })();

  // Reset Game button
  (function insertResetButton() {
    if (document.getElementById('reset-game-button')) return;
    const btn = document.createElement('button');
    btn.id = 'reset-game-button';
    btn.type = 'button';
    btn.innerText = 'Reset Game';
    btn.title = 'Reset game state and location (keep position)';
    btn.style.position = 'absolute';
    btn.style.left = 'calc(50% - 9vh)'; 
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
    
    const style = document.createElement('style');
    style.textContent = `#reset-game-button:active { transform: translateX(-50%) scale(0.98); }`;
    document.head.appendChild(style);

    btn.addEventListener('click', () => {
      try {
        const ow = window.currentOverworld;
        let startConfig = {};
        
        if (ow && ow.map && ow.map.gameObjects && ow.map.gameObjects.Sunny) {
          const sunny = ow.map.gameObjects.Sunny;
          // Capture current pixel position, map key, direction, and selected sprite source
          startConfig = {
            mapKey: ow.map._mapKey,
            x: sunny.x,
            y: sunny.y,
            direction: sunny.direction,
            src: window.selectedChar,
          };
        }
        
        resetGame(startConfig);
        
        // small feedback: play MenuPress SFX
        try { window.SFX && window.SFX.MenuPress && window.SFX.MenuPress.play(); } catch (e) {}
      } catch (e) {
        console.error("[ResetGame] button failed:", e);
      }
    });

    document.body.appendChild(btn);

    // auto-hide when game removed
    const mo = new MutationObserver(() => {
      const gameExists = !!document.querySelector('.game-container');
      const el = document.getElementById('reset-game-button');
      if (!el) return;
      el.style.display = gameExists ? 'block' : 'none';
    });
    mo.observe(document.body, { childList: true, subtree: false });
  })();

  // track follower NPCs and player trail
  window._followerNPCs = window._followerNPCs || []; // store npc ids
  window._playerTrail = window._playerTrail || []; // array of recent {x,y}
  window._maxTrail = 40; // number of recent positions to keep (sampling resolution)

  // Persist follower state across map reloads (positions + sprite choices)
  window._followerState = window._followerState || {}; // id -> { x, y, sprite, direction, targetX, targetY }

  // sprite pool for followers to avoid reuse until exhausted
  window._followerSpritePool = window._followerSpritePool || null;

  // wanderers tracking (separate from followers)
  window._wanderers = window._wanderers || []; // ids of wanderers
  window._wanderState = window._wanderState || {}; // id -> state

  // store transient door-enter events / randomizer for wanderers
  window._wanderRandomizer = window._wanderRandomizer || {}; // id -> { destMap, enteredAt, fromMap }

  // initialize or refill follower sprite pool ensuring no duplicates until exhausted
  function refillFollowerPool() {
    const choices = [
      './sprites/chars/sunny.png',
      './sprites/chars/bagel.png',
      './sprites/chars/aubs.png',
      './sprites/chars/kel.png',
      './sprites/chars/hero.png'
    ].filter(p => p !== window.selectedChar);

    // remove currently assigned follower sprites to avoid duplicates when possible
    const used = new Set();
    try {
      const map = window.currentOverworld && window.currentOverworld.map;
      if (map) {
        window._followerNPCs.forEach(id => {
          const key = `npc_${id}`;
          const obj = map.gameObjects[key];
          if (obj && obj.sprite && obj.sprite.image && obj.sprite.image.src) {
            used.add(obj.sprite.image.src);
          }
        });
      }
    } catch (e) {}

    // prefer unused options first
    const unused = choices.filter(c => !used.has(c));
    const pool = unused.concat(choices.filter(c => unused.indexOf(c) === -1));
    // shuffle pool deterministically enough for variety
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    window._followerSpritePool = pool;
  }

  // ensure pool initially populated
  if (!window._followerSpritePool || !window._followerSpritePool.length) refillFollowerPool();

  // helper to get a unique follower sprite (removes chosen sprite from pool)
  function pickUniqueFollowerSpriteExcluding(excludePath) {
    if (!window._followerSpritePool || !window._followerSpritePool.length) {
      refillFollowerPool();
    }
    // ensure excludePath removed from front if present
    window._followerSpritePool = window._followerSpritePool.filter(p => p !== excludePath);
    const sprite = window._followerSpritePool.shift();
    // if pool becomes too small, schedule refill but keep current selection unique
    if (!window._followerSpritePool.length) refillFollowerPool();
    return sprite || excludePath || './sprites/chars/sunny.png';
  }

  // expose pickRandom (backwards compatible) to use unique selection
  window.pickRandomFollowerSpriteExcluding = pickUniqueFollowerSpriteExcluding;

  // helper to snapshot existing follower objects before a map swap
  window._snapshotFollowers = function(map) {
    try {
      if (!map || !map.gameObjects) return;
      window._followerNPCs.forEach(id => {
        const key = `npc_${id}`;
        const obj = map.gameObjects[key];
        if (obj) {
          window._followerState[id] = {
            x: obj.x,
            y: obj.y,
            sprite: (obj.sprite && obj.sprite.image && obj.sprite.image.src) ? obj.sprite.image.src : pickUniqueFollowerSpriteExcluding(window.selectedChar),
            direction: obj.direction || 'down',
            targetX: obj.targetX || obj.x,
            targetY: obj.targetY || obj.y,
            remoteSmoothingSpeed: obj.remoteSmoothingSpeed || 6,
          };
        }
      });
    } catch (e) {}
  };

  // helper to snapshot wanderers before a map swap
  window._snapshotWanderers = function(map) {
    try {
      if (!map || !map.gameObjects) return;
      window._wanderers.forEach(id => {
        const key = `wander_${id}`;
        const obj = map.gameObjects[key];
        if (obj) {
          const state = window._wanderState[id] || {};
          window._wanderState[id] = {
            x: obj.x,
            y: obj.y,
            sprite: (obj.sprite && obj.sprite.image && obj.sprite.image.src) ? obj.sprite.image.src : state.sprite || pickUniqueFollowerSpriteExcluding(window.selectedChar),
            nextMoveAt: state.nextMoveAt || Date.now() + 500,
            inDoor: state.inDoor || null,
            remoteSmoothingSpeed: obj.remoteSmoothingSpeed || 4,
          };
          // persist any door-enter event into randomizer as well
          if (state.inDoor) {
            window._wanderRandomizer[id] = {
              destMap: state.inDoor.destMap || state.inDoor,
              enteredAt: state.inDoor.enteredAt || Date.now(),
              fromMap: state.inDoor.fromMap || null,
            };
          }
        }
      });
    } catch (e) {}
  };

  // helper to reserve/free a tile as occupied for NPC collision (uses map.addWall/removeWall)
  window.reserveTile = function(map, id, x, y) {
    try {
      if (!map || x === undefined || y === undefined) return;
      const key = `${x},${y}`;
      // track per-object reservation so we can clear it safely
      if (!map._reservations) map._reservations = {};
      // clear previous reservation for id
      if (map._reservations[id]) {
        const prev = map._reservations[id];
        if (prev.x !== x || prev.y !== y) {
          map.removeWall(prev.x, prev.y);
        }
      }
      map._reservations[id] = { x, y };
      map.addWall(x, y);
    } catch (e) {}
  }

  window.freeReservation = function(map, id) {
    try {
      if (!map || !map._reservations || !map._reservations[id]) return;
      const prev = map._reservations[id];
      map.removeWall(prev.x, prev.y);
      delete map._reservations[id];
    } catch (e) {}
  }

  // track last seen player pos to avoid recalculating follower targets when player is idle
  window._lastPlayerPos = window._lastPlayerPos || { x: null, y: null };
  window._playerMovedSinceFollowersUpdate = true;

  // push player position into trail regularly (higher cadence than broadcast so followers look smooth)
  setInterval(() => {
    try {
      if (!window.currentOverworld || !window.currentOverworld.map) return;
      const sunny = window.currentOverworld.map.gameObjects.Sunny;
      if (!sunny) return;
      // add current position
      window._playerTrail.unshift({ x: sunny.x, y: sunny.y });
      if (window._playerTrail.length > window._maxTrail) window._playerTrail.length = window._maxTrail;

      // detect movement since last tick
      if (window._lastPlayerPos.x !== sunny.x || window._lastPlayerPos.y !== sunny.y) {
        window._playerMovedSinceFollowersUpdate = true;
        window._lastPlayerPos.x = sunny.x;
        window._lastPlayerPos.y = sunny.y;
      }
    } catch (e) {}
  }, 100);

  // Single stable follower-targeting loop: ensure each follower occupies a tile directly behind the player.
  // Only updates targets when player moves and only changes reservation when the desired tile actually changes.
  setInterval(() => {
    try {
      const map = window.currentOverworld && window.currentOverworld.map;
      if (!map) return;
      if (!window._followerNPCs.length) return;

      // only update follower targets when player has moved since last update to reduce jitter
      if (!window._playerMovedSinceFollowersUpdate) return;
      window._playerMovedSinceFollowersUpdate = false;

      const sunny = map.gameObjects.Sunny;
      if (!sunny) return;

      // Determine the "behind" vector based on the player's facing direction (one tile behind).
      const behindVec = { x: 0, y: 0 };
      switch (sunny.direction) {
        case "up":    behindVec.y = 32; break;
        case "down":  behindVec.y = -32; break;
        case "left":  behindVec.x = 32; break;
        case "right": behindVec.x = -32; break;
      }

      const isConflict = (tx, ty, skipKey) => {
        for (const k of Object.keys(map.gameObjects)) {
          if (k === skipKey) continue;
          const p = map.gameObjects[k];
          if (!p) continue;
          if (p.x === tx && p.y === ty) return true;
        }
        return false;
      };

      window._followerNPCs.forEach((npcId, idx) => {
        const key = `npc_${npcId}`;
        const obj = map.gameObjects[key];
        if (!obj) return;

        // Each follower sits one tile behind the player (spacing by index to avoid stacking on same tile)
        const target = {
          x: sunny.x + behindVec.x * (idx + 1),
          y: sunny.y + behindVec.y * (idx + 1),
        };

        // If blocked, prefer directly behind first, otherwise try adjacent tiles; if none, keep current spot.
        if (map.walls[`${target.x},${target.y}`] || isConflict(target.x, target.y, key)) {
          const candidates = [
            { x: target.x, y: target.y },
            { x: target.x - 32, y: target.y },
            { x: target.x + 32, y: target.y },
            { x: target.x, y: target.y - 32 },
            { x: target.x, y: target.y + 32 },
          ];
          let found = false;
          for (const c of candidates) {
            if (!map.walls[`${c.x},${c.y}`] && !isConflict(c.x, c.y, key)) {
              target.x = c.x; target.y = c.y;
              found = true; break;
            }
          }
          if (!found) {
            target.x = obj.x; target.y = obj.y;
          }
        }

        // Only update reservation/targets when they actually change to prevent rapid reserve/free jitter
        if (obj.targetX !== target.x || obj.targetY !== target.y) {
          obj.targetX = target.x;
          obj.targetY = target.y;
          reserveTile(map, key, obj.targetX, obj.targetY);
        }

        // force follower to face player's current direction and let Person's smoothing handle movement
        obj.direction = sunny.direction;
      });
    } catch (e) {}
  }, 180);

  // periodic broadcast of local presence if connected; safe no-op if not
  setInterval(() => {
    try {
      if (!window.currentOverworld || !window.currentOverworld.map) return;
      const sunny = window.currentOverworld.map.gameObjects.Sunny;
      if (!sunny) return;
      Multi.broadcastPresence({
        type: 'player',
        clientId: window.localClientId,
        selectedChar: window.selectedChar,
        x: sunny.x,
        y: sunny.y,
        direction: sunny.direction,
      });
    } catch (e) {
      // swallow errors — ensures multiplayer failure won't crash game
    }
  }, 250);

	resetGame();

  // Debug overlay: show player's exact tile and map position (updates regularly)
  (function insertDebugOverlay() {
    if (document.getElementById('debug-overlay')) return;
    const el = document.createElement('div');
    el.id = 'debug-overlay';
    el.style.position = 'absolute';
    el.style.left = '2.5vh';
    el.style.top = '50%';
    el.style.transform = 'translateY(-50%)';
    el.style.zIndex = '60';
    el.style.background = 'rgba(0,0,0,0.7)';
    el.style.color = '#fff';
    el.style.fontFamily = 'GameFont, sans-serif';
    el.style.fontSize = '1.2vh';
    el.style.padding = '0.4vh';
    el.style.border = '0.12vh solid rgba(255,255,255,0.12)';
    el.style.pointerEvents = 'none';
    el.innerText = 'Debug: initializing...';
    document.body.appendChild(el);

    const upd = () => {
      try {
        const map = window.currentOverworld && window.currentOverworld.map;
        if (!map || !map.gameObjects || !map.gameObjects.Sunny) {
          el.innerText = 'Debug: no map/player';
          return;
        }
        const sunny = map.gameObjects.Sunny;
        // current tile coords in grid (x/32, y/32) plus exact pixel pos and map key
        const gridX = sunny.x / 32;
        const gridY = sunny.y / 32;
        const mapKey = map._mapKey || (map.lowerImage && map.lowerImage.src) || 'unknown';
        el.innerText = `Map: ${mapKey}\nPixel: (${sunny.x}, ${sunny.y})\nTile: (${gridX}, ${gridY})\nDir: ${sunny.direction}`;
      } catch (e) {
        el.innerText = 'Debug: error';
      }
    };

    // update at 6 times per second for responsive but lightweight logging
    const iv = setInterval(upd, 166);
    // clean up when game container removed
    const observer = new MutationObserver(() => {
      if (!document.querySelector('.game-container')) {
        clearInterval(iv);
        try { el.remove(); } catch (e) {}
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: false });
  })();

  // (Tile history UI removed per request)
  // --- Tile history tracker (middle-right) showing last 9 visited tiles ---
  // (function insertTileHistoryBox() {
  //   if (document.getElementById('tile-history-box')) return;
  //   const box = document.createElement('div');
  //   box.id = 'tile-history-box';
  //   box.style.position = 'absolute';
  //   box.style.left = '2.5vh'; // moved from right to left
  //   box.style.top = '40%';
  //   box.style.transform = 'translateY(-50%)';
  //   box.style.zIndex = '70';
  //   box.style.background = 'rgba(0,0,0,0.8)';
  //   box.style.border = '0.12vh solid rgba(255,255,255,0.12)';
  //   box.style.color = '#fff';
  //   box.style.fontFamily = 'GameFont, sans-serif';
  //   box.style.fontSize = '1.2vh';
  //   box.style.padding = '0.6vh';
  //   box.style.width = '9.5vh';
  //   box.style.boxSizing = 'border-box';
  //   box.style.pointerEvents = 'none';
  //   box.innerHTML = `<div style="font-weight:bold; text-align:center; margin-bottom:0.4vh;">Tiles</div><div id="tile-history-list" style="display:flex;flex-direction:column;gap:0.2vh;align-items:center;"></div>`;
  //   document.body.appendChild(box);

  //   function updateTileHistory() {
  //     try {
  //       const list = document.getElementById('tile-history-list');
  //       if (!list) return;

  //       // Display map key/version at top of box when available
  //       const map = window.currentOverworld && window.currentOverworld.map;
  //       const mapKey = (map && map._mapKey) ? map._mapKey : 'Unknown';
  //       // show map key above tile list
  //       list.previousMapKey = list.previousMapKey || null;
  //       if (list.previousMapKey !== mapKey) {
  //         // rebuild container with title + list to ensure map label updates
  //         list.parentElement.innerHTML = `<div style="font-weight:bold; text-align:center; margin-bottom:0.4vh;">${escapeHtml(mapKey)}</div><div id="tile-history-list" style="display:flex;flex-direction:column;gap:0.2vh;align-items:center;"></div>`;
  //       }

  //       const listRef = document.getElementById('tile-history-list');
  //       if (!listRef) return;

  //       // Take the global _playerTrail (pixel positions) and convert to tile coords (x/32, y/32)
  //       const trail = window._playerTrail || [];
  //       const seen = [];
  //       const tiles = [];
  //       for (let i = 0; i < trail.length && tiles.length < 9; i++) {
  //         const p = trail[i];
  //         if (!p) continue;
  //         const tx = Math.round(p.x / 32);
  //         const ty = Math.round(p.y / 32);
  //         const key = `${tx},${ty}`;
  //         // avoid immediate duplicates in display (show recent unique tiles)
  //         if (seen[0] === key) continue;
  //         seen.unshift(key);
  //         tiles.push({ tx, ty });
  //       }

  //       // Build visual rows
  //       listRef.innerHTML = '';
  //       if (!tiles.length) {
  //         listRef.innerHTML = '<div style="opacity:0.6">No data</div>';
  //         return;
  //       }
  //       // show most recent first (left/top)
  //       for (let i = 0; i < tiles.length; i++) {
  //         const t = tiles[i];
  //         const el = document.createElement('div');
  //         el.style.fontSize = '1.05vh';
  //         el.style.opacity = '0.95';
  //         el.textContent = `${t.tx},${t.ty}`;
  //         listRef.appendChild(el);
  //       }
  //     } catch (e) {}
  //   }

  //   // basic escape helper for safety
  //   function escapeHtml(s) {
  //     if (s === undefined || s === null) return '';
  //     return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  //   }

  //   // update frequently but lightweight
  //   const iv2 = setInterval(updateTileHistory, 250);

  //   // cleanup when game container goes away
  //   const obs = new MutationObserver(() => {
  //     if (!document.querySelector('.game-container')) {
  //       clearInterval(iv2);
  //       try { box.remove(); } catch (e) {}
  //       obs.disconnect();
  //     }
  //   });
  //   obs.observe(document.body, { childList: true, subtree: false });
  // })();

  // Whenever the player changes their selectedChar, ensure followers never use that sprite.
  // Update existing follower sprites if they accidentally match selectedChar.
  const ensureFollowersAvoidPlayerSprite = () => {
    const map = window.currentOverworld && window.currentOverworld.map;
    if (!map) return;
    window._followerNPCs.forEach((npcId) => {
      const key = `npc_${npcId}`;
      const obj = map.gameObjects[key];
      if (obj && obj.sprite && obj.sprite.image && obj.sprite.image.src) {
        if ((obj.sprite.image.src || "").endsWith(window.selectedChar.split('/').pop())) {
          // pick a new sprite different from selectedChar
          obj.sprite.image.src = pickRandomFollowerSpriteExcluding(window.selectedChar);
          obj.sprite.processedCanvas = null;
        }
      }
    });
  };

  // Listen for when player changes char via selector by wrapping setupCharSelector's click (we already set selectedChar there),
  // but also add a small observer: poll for changes to window.selectedChar (to be safe).
  window._lastSelectedChar = window.selectedChar;
  setInterval(() => {
    if (window._lastSelectedChar !== window.selectedChar) {
      window._lastSelectedChar = window.selectedChar;
      ensureFollowersAvoidPlayerSprite();
    }
  }, 300);

  // push player position into trail regularly (higher cadence than broadcast so followers look smooth)
  setInterval(() => {
    try {
      if (!window.currentOverworld || !window.currentOverworld.map) return;
      const sunny = window.currentOverworld.map.gameObjects.Sunny;
      if (!sunny) return;
      // add current position
      window._playerTrail.unshift({ x: sunny.x, y: sunny.y });
      if (window._playerTrail.length > window._maxTrail) window._playerTrail.length = window._maxTrail;
    } catch (e) {}
  }, 100);

  // follower update loop: assign targets to each follower based on trail offset
  setInterval(() => {
    try {
      const map = window.currentOverworld && window.currentOverworld.map;
      if (!map) return;
      if (!window._followerNPCs.length) return;
      // helper to check conflicts with player or peers
      const isConflict = (tx, ty) => {
        // conflict with any peer_* objects
        for (const k of Object.keys(map.gameObjects)) {
          if (k.startsWith('peer_')) {
            const p = map.gameObjects[k];
            if (p && p.x === tx && p.y === ty) return true;
          }
        }
        // conflict with other followers (avoid stacking exact same coords)
        for (const fid of window._followerNPCs) {
          const keyOther = `npc_${fid}`;
          const other = map.gameObjects[keyOther];
          if (other && other.x === tx && other.y === ty) return true;
        }
        return false;
      };

      // each follower follows a position further back in trail (index increases)
      window._followerNPCs.forEach((npcId, idx) => {
        const key = `npc_${npcId}`;
        const obj = map.gameObjects[key];
        if (!obj) return;
        // compute desired trail index (space followers apart)
        const gap = Math.max(6, Math.floor(window._maxTrail / Math.max(1, window._followerNPCs.length + 1)));
        const trailIndex = Math.min(window._playerTrail.length - 1, (idx + 1) * gap - 1);
        let target = null;
        if (trailIndex >= 0 && window._playerTrail[trailIndex]) {
          target = { x: window._playerTrail[trailIndex].x, y: window._playerTrail[trailIndex].y };
        } else if (window._playerTrail.length > 0) {
          const fallback = window._playerTrail[window._playerTrail.length - 1];
          target = { x: fallback.x, y: fallback.y };
        }

        if (target) {
          // If target conflicts with peers, try to nudge it; we intentionally allow matching player's tile now.
          if (isConflict(target.x, target.y)) {
            const candidates = [
              { x: target.x - 32, y: target.y }, // left
              { x: target.x, y: target.y - 32 }, // up
              { x: target.x + 32, y: target.y }, // right
              { x: target.x, y: target.y + 32 }, // down
            ];
            let found = false;
            for (const c of candidates) {
              // ensure within map and not conflicting with walls by simple check against map.walls
              const keyCord = `${c.x},${c.y}`;
              if (!map.walls[keyCord] && !isConflict(c.x, c.y)) {
                target = c;
                found = true;
                break;
              }
            }
            // if still conflicting, keep the original target (may be player's tile)
          }

          obj.targetX = target.x;
          obj.targetY = target.y;

          // force follower to face player's direction
          const sunny = map.gameObjects.Sunny;
          if (sunny) obj.direction = sunny.direction;
        }
      });
    } catch (e) {}
  }, 120);

  // helper to restore wanderers into a freshly created map after a map swap
  window._restoreWanderers = function(map) {
    try {
      if (!map || !map.gameObjects) return;
      window._wanderers.forEach((id) => {
        const key = `wander_${id}`;
        const state = window._wanderState[id] || {};
        const sprite = state.sprite || pickUniqueFollowerSpriteExcluding(window.selectedChar);
        const x = state.x !== undefined ? state.x : (map.gameObjects.Sunny ? map.gameObjects.Sunny.x - 96 : utils.withGrid(2));
        const y = state.y !== undefined ? state.y : (map.gameObjects.Sunny ? map.gameObjects.Sunny.y + 96 : utils.withGrid(6));
        const nextMoveAt = state.nextMoveAt || Date.now() + 500 + Math.random() * 1500;
        const remoteSmoothingSpeed = state.remoteSmoothingSpeed || 4;

        if (!map.gameObjects[key]) {
          map.gameObjects[key] = new Person({
            isPlayerControled: false,
            // use local movement (not remote smoothing) so wanderers walk smoothly via movingProgressRemaining
            isRemote: false,
            x: x,
            y: y,
            src: sprite,
            direction: state.direction || 'down',
            offsetY: -6,
            remoteSmoothingSpeed,
          });
        } else {
          const obj = map.gameObjects[key];
          obj.x = x; obj.y = y; obj.targetX = state.targetX || x; obj.targetY = state.targetY || y;
          if (state.sprite) { obj.sprite.image.src = state.sprite; obj.sprite.processedCanvas = null; }
          obj.remoteSmoothingSpeed = remoteSmoothingSpeed;
        }
        // re-reserve their tile
        reserveTile(map, key, x, y);

        window._wanderState[id] = { x, y, sprite, nextMoveAt, inDoor: state.inDoor || null, remoteSmoothingSpeed };
      });

      // update UI count if needed
      const num = document.getElementById('wander-count-num');
      if (num) num.textContent = String(window._wanderers.length);
    } catch (e) {}
  };

  // init multiplayer (resilient, non-blocking)
  Multi.init().then(() => {
    // subscribe to other players' presence updates (if server exists)
    Multi.onPresence((payload) => {
      // payload example: { clientId: "...", selectedChar: "...", x: 128, y: 64, direction: "down" }
      if (!payload) return;

      // Always normalize clientId field from payload
      const remoteId = payload.clientId || payload.from || payload.client || null;
      if (!remoteId) return;

      // Extra guard: if remote id matches our local client id or matches the websim room client id, ignore it
      if (remoteId === window.localClientId) return;
      const websimRoom = (typeof Multi._websimRoom === 'function' && Multi._websimRoom()) ? Multi._websimRoom() : null;
      if (websimRoom && remoteId === websimRoom.clientId) return;

      // apply remote selectedChar if it's an instruction to change main sprite across clients
      if (payload.type === 'selectChar' && payload.selectedChar) {
        // if a remote chooses a char we won't override local selectedChar, but we can reflect visually if desired
        // no-op for now to keep singleplayer authoritative
      }

      // If we receive a remote "player" position for a peer, we can create or update a ghost object here.
      try {
        const map = window.currentOverworld && window.currentOverworld.map;
        if (!map) return;
        // Create or update a ghost gameObject for the remote id
        const id = remoteId;
        if (!map.gameObjects[`peer_${id}`]) {
          // create a simple non-interactive Person clone with their sprite
          map.gameObjects[`peer_${id}`] = new Person({
            isPlayerControled: false,
            isRemote: true,
            x: payload.x !== undefined ? payload.x : utils.withGrid(4),
            y: payload.y !== undefined ? payload.y : utils.withGrid(4),
            src: payload.selectedChar || './sprites/chars/sunny.png',
            direction: payload.direction || 'down',
            offsetY: -6,
          });
        } else {
          const obj = map.gameObjects[`peer_${id}`];
          // keep remote flag true
          obj.isRemote = true;
          if (payload.x !== undefined) obj.targetX = payload.x;
          if (payload.y !== undefined) obj.targetY = payload.y;
          if (payload.selectedChar) obj.sprite.image.src = payload.selectedChar;
          if (payload.direction) obj.direction = payload.direction;
        }
      } catch (e) {
        console.warn("[Multi] apply presence failed", e);
      }
    });

    // If connected via Websim, create visible peer objects for any already-present players so they appear immediately
    try {
      const websimRoom = (typeof Multi._websimRoom === 'function') ? Multi._websimRoom() : null;
      if (websimRoom && websimRoom.peers && Object.keys(websimRoom.peers).length) {
        const map = window.currentOverworld && window.currentOverworld.map;
        if (map) {
          Object.entries(websimRoom.peers).forEach(([id, info]) => {
            try {
              // skip ourself if present in peers
              const myId = (websimRoom.clientId || window.localClientId);
              if (id === myId) return;
              // if peer already exists, skip
              if (map.gameObjects[`peer_${id}`]) return;
              // create peer visible on the current map; place at a sensible default if no presence pos supplied
              const px = (info && info.x) ? info.x : utils.withGrid(4);
              const py = (info && info.y) ? info.y : utils.withGrid(4);
              const sprite = (info && info.selectedChar) ? info.selectedChar : (info && info.avatarUrl ? info.avatarUrl : './sprites/chars/sunny.png');
              map.gameObjects[`peer_${id}`] = new Person({
                isPlayerControled: false,
                isRemote: true,
                x: px,
                y: py,
                src: sprite,
                direction: (info && info.direction) ? info.direction : 'down',
                offsetY: -6,
              });
            } catch (e) { /* ignore per-peer errors */ }
          });
        }
      }
    } catch (e) { /* best-effort only */ }

    // Setup websim-only chat if available
    try {
      const room = (typeof Multi._websimRoom === 'function') ? Multi._websimRoom() : null;
      const websimAvailable = room && typeof room.send === 'function';
      setupChatUI(websimAvailable, room);
      setupPlayerBox(websimAvailable, room); // <-- new: create player box UI
    } catch (e) {
      setupChatUI(false, null);
      setupPlayerBox(false, null); // ensure box created but disabled
    }
  }).catch((e) => {
    console.warn("[Multi] init failure, running singleplayer", e);
    // Ensure chat UI disabled
    setupChatUI(false, null);
  });

}

// new helper to populate and handle char selection
function setupCharSelector(){
	const container = document.getElementById('char-options');
	if(!container) return;

	// List of filenames in sprites/chars/ - add filenames here if you add new characters
	const charFiles = [
		"sunny.png",
		"bagel.png",
    "aubs.png",
    "kel.png",
    "hero.png"
	];

	container.innerHTML = "";

	charFiles.forEach((file) => {
		const fullPath = `./sprites/chars/${file}`;
		const btn = document.createElement('div');
		btn.className = 'char-option';
		btn.title = file;

		// Use a background image cropped to the front-facing (down) frame.
		// Position and sizing reverted to a normal, unzoomed preview.
		btn.style.backgroundImage = `url("${fullPath}")`;
		btn.style.backgroundRepeat = 'no-repeat';
		// show the standard down-facing frame region (sourceX ~ -32px to align the front-facing frame)
		btn.style.backgroundPosition = `-32px 0px`;
		// revert zoom to default (let CSS box size handle visual scale)
		btn.style.backgroundSize = 'auto';
		// ensure crisp pixelated scaling
		btn.style.imageRendering = 'pixelated';

		// mark selected if matches
		if(window.selectedChar === fullPath){
			btn.classList.add('selected');
		}

		btn.addEventListener('click', () => {
			// deselect siblings
			document.querySelectorAll('.char-option').forEach(el => el.classList.remove('selected'));
			btn.classList.add('selected');

			// store selection locally (purely local operation)
			window.selectedChar = fullPath;

			// update any existing Sunny sprites in current MapsConfig safely
			try {
				if (window.MapsConfig) {
					Object.values(window.MapsConfig).forEach(map => {
						try {
							if (map.gameObjects && map.gameObjects.Sunny && map.gameObjects.Sunny.sprite) {
								map.gameObjects.Sunny.sprite.image.src = window.selectedChar;
								// try reprocess in case new sprite needs processing
								map.gameObjects.Sunny.sprite.processedCanvas = null;
							}
						} catch (e) {
							// per-map failures ignored to keep selection working
						}
					});
				}
			} catch (e) {
				// swallow to keep operation local and safe
			}

			// also update currently active overworld if running (safe, non-blocking)
			try {
				if (window.currentOverworld && window.currentOverworld.map && window.currentOverworld.map.gameObjects && window.currentOverworld.map.gameObjects.Sunny) {
					const sunnyObj = window.currentOverworld.map.gameObjects.Sunny;
					if (sunnyObj && sunnyObj.sprite) {
						sunnyObj.sprite.image.src = window.selectedChar;
						sunnyObj.sprite.processedCanvas = null;
					}
				}
			} catch (e) {
				// ignore any errors from overworld / networking interference
			}
		});

		container.appendChild(btn);
	});
}

// Helpers for follower NPCs

function pickRandomFollowerSpriteExcluding(excludePath) {
  const options = [
    './sprites/chars/sunny.png',
    './sprites/chars/bagel.png',
    './sprites/chars/aubs.png',
    './sprites/chars/kel.png',
    './sprites/chars/hero.png'
  ].filter(p => p !== excludePath);
  // ensure at least one option exists
  if (options.length === 0) return './sprites/chars/sunny.png';
  return options[Math.floor(Math.random() * options.length)];
}

let _npcIdCounter = window._npcIdCounter || 1;

// Disable direct follower creation for now - stub out functions so calls won't error.
function addFollowerNPC() {
  console.warn("Followers are disabled in this build.");
  // ensure UI count remains zero
  const num = document.getElementById('npc-count-num');
  if (num) num.textContent = "0";
}

function removeFollowerNPC() {
  console.warn("Followers are disabled in this build.");
  const num = document.getElementById('npc-count-num');
  if (num) num.textContent = "0";
}

// Wandering NPC helpers (new)
function addWanderingNPC() {
  try {
    const map = window.currentOverworld && window.currentOverworld.map;
    if (!map) return;
    const id = _npcIdCounter++;
    window._wanderers.push(id);
    const key = `wander_${id}`;

    // pick a sprite that avoids player's selected char and any currently used sprites by followers/wanderers/peers
    const used = new Set();
    try {
      Object.keys(map.gameObjects).forEach(k => {
        const o = map.gameObjects[k];
        if (o && o.sprite && o.sprite.image && o.sprite.image.src) used.add(o.sprite.image.src);
      });
    } catch (e) {}

    const masterPool = [
      './sprites/chars/sunny.png',
      './sprites/chars/bagel.png',
      './sprites/chars/aubs.png',
      './sprites/chars/kel.png',
      './sprites/chars/hero.png'
    ];

    // Exclude player's selected char and currently used sprites to avoid duplicates until exhausted
    let pool = masterPool.filter(p => p !== window.selectedChar && !used.has(p));

    // If pool has no options left, allow any except player's selectedChar (so we never use player's sprite)
    if (!pool.length) {
      pool = masterPool.filter(p => p !== window.selectedChar);
    }

    // Weighted selection: 50% kel, 25% basil (hero.png), 15%aubs, else random from pool (10%)
    const weightedPick = () => {
      // define weights
      const weights = [
        { path: './sprites/chars/kel.png', weight: 0.50 },
        { path: './sprites/chars/hero.png', weight: 0.25 }, // basil
        { path: './sprites/chars/aubs.png', weight: 0.15 },
      ];
      // remaining weight to fill from pool (10%)
      const remainingWeight = Math.max(0, 1 - weights.reduce((s, w) => s + w.weight, 0));
      // build cumulative distribution
      const picks = [];
      weights.forEach(w => {
        // exclude any that match player's selectedChar
        if (w.path !== window.selectedChar) picks.push(w);
      });
      // if pool has others, add a catch-all entry for remaining weight
      if (pool.length > 0 && remainingWeight > 0) {
        picks.push({ path: 'POOL_RANDOM', weight: remainingWeight });
      }

      // normalize in case some were excluded
      const total = picks.reduce((s, p) => s + p.weight, 0);
      let r = Math.random() * total;
      for (const p of picks) {
        if (r < p.weight) {
          if (p.path === 'POOL_RANDOM') {
            // choose uniformly from pool
            return pool[Math.floor(Math.random() * pool.length)];
          }
          return p.path;
        }
        r -= p.weight;
      }
      // fallback
      return pool.length ? pool[Math.floor(Math.random() * pool.length)] : masterPool[0];
    };

    // pick sprite using weighted selection, but ensure it's not the player's selected char
    let sprite = weightedPick();
    if (sprite === window.selectedChar) {
      // fallback to any allowed in pool
      sprite = pool.length ? pool[Math.floor(Math.random() * pool.length)] : masterPool[0];
    }

    // spawn within 2 tiles (±2) of player (randomized) ensuring spawn tile is valid (not a wall, not occupied)
    const sunny = map.gameObjects.Sunny;
    // compute random offset within -2..2 tiles (32px per tile)
    const randTileOffset = () => (Math.floor(Math.random() * 5) - 2) * 32; // -2,-1,0,1,2 tiles
    let startX = (sunny && sunny.x) ? sunny.x + randTileOffset() : utils.withGrid(2);
    let startY = (sunny && sunny.y) ? sunny.y + randTileOffset() : utils.withGrid(6);

    // helper to check conflicts and walls
    const conflictSpawn = (tx, ty) => {
      const keyCord = `${tx},${ty}`;
      if (map.walls && map.walls[keyCord]) return true;
      if (sunny && tx === sunny.x && ty === sunny.y) return true;
      for (const k of Object.keys(map.gameObjects)) {
        if (k.startsWith('peer_') || k.startsWith('npc_') || k.startsWith('wander_')) {
          const p = map.gameObjects[k];
          if (p && p.x === tx && p.y === ty) return true;
        }
      }
      return false;
    };

    // try to find nearest valid spawn in outward spiral up to some radius (deterministic list)
    let found = false;
    let attempts = 0;
    const maxAttempts = 24;
    let tx = startX, ty = startY;
    const offsets = [
      [0,0], [-32,0],[32,0],[0,-32],[0,32], [-64,0],[64,0],[0,-64],[0,64], [-32,-32],[32,-32],[-32,32],[32,32],
      [-96,0],[96,0],[0,-96],[0,96],[-128,0],[128,0],[0,-128],[0,128]
    ];
    while (!found && attempts < maxAttempts) {
      const off = offsets[attempts % offsets.length];
      tx = startX + off[0];
      ty = startY + off[1];
      if (!conflictSpawn(tx, ty)) {
        found = true;
        break;
      }
      attempts++;
    }
    if (!found) {
      // fallback to simple offset away from player
      tx = startX - 32;
      ty = startY + 32;
    }

    map.gameObjects[key] = new Person({
      isPlayerControled: false,
      isRemote: true,
      x: tx,
      y: ty,
      src: sprite,
      direction: 'down',
      offsetY: -6,
      remoteSmoothingSpeed: 6,
    });

    // reserve the spawn tile so others won't pick it
    reserveTile(map, key, tx, ty);

    // store wander state
    window._wanderState[id] = { x: tx, y: ty, sprite, nextMoveAt: Date.now() + 500 + Math.random() * 1500, inDoor: null };

    const num = document.getElementById('wander-count-num');
    if (num) num.textContent = String(window._wanderers.length);
  } catch (e) {
    console.warn("addWanderingNPC failed", e);
  }
}

function removeWanderingNPC() {
  try {
    const map = window.currentOverworld && window.currentOverworld.map;
    if (!map) return;
    const id = window._wanderers.pop();
    if (!id) return;
    const key = `wander_${id}`;
    if (map.gameObjects[key]) delete map.gameObjects[key];
    // free any reservation for this wanderer
    freeReservation(map, key);
    if (window._wanderState && window._wanderState[id]) delete window._wanderState[id];
    const num = document.getElementById('wander-count-num');
    if (num) num.textContent = String(window._wanderers.length);
  } catch (e) {
    console.warn("removeWanderingNPC failed", e);
  }
}

// wanderers periodic behavior: pick a nearby free tile and set as target
setInterval(() => {
  try {
    const map = window.currentOverworld && window.currentOverworld.map;
    if (!map) return;
    window._wanderers.forEach(id => {
      const key = `wander_${id}`;
      const obj = map.gameObjects[key];
      const state = window._wanderState[id];
      if (!obj || !state) return;
      const now = Date.now();
      if (now < state.nextMoveAt) return;

      // choose random direction candidates (4-adjacent) and shuffle
      const candidates = [
        { x: obj.x - 32, y: obj.y },
        { x: obj.x + 32, y: obj.y },
        { x: obj.x, y: obj.y - 32 },
        { x: obj.x, y: obj.y + 32 },
      ];
      for (let i = candidates.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
      }

      // pick first not blocked by wall and not occupied by peers/followers/wanderers (and avoid exact player tile)
      let picked = null;
      for (const c of candidates) {
        const keyCord = `${c.x},${c.y}`;
        if (map.walls && map.walls[keyCord]) continue;
        // avoid player's current tile (exact match)
        const sunny = map.gameObjects.Sunny;
        if (sunny && c.x === sunny.x && c.y === sunny.y) continue;
        // avoid peers and any other NPCs
        let conflict = false;
        for (const k of Object.keys(map.gameObjects)) {
          if (k === key) continue; // skip self
          if (k.startsWith('peer_') || k.startsWith('npc_') || k.startsWith('wander_')) {
            const p = map.gameObjects[k];
            if (p && p.x === c.x && p.y === c.y) { conflict = true; break; }
          }
        }
        if (!conflict) { picked = c; break; }
      }

      // If no candidate found, attempt a 2-step check (try to step diagonally or stay)
      if (!picked) {
        const altCandidates = [
          { x: obj.x - 64, y: obj.y },
          { x: obj.x + 64, y: obj.y },
          { x: obj.x, y: obj.y - 64 },
          { x: obj.x, y: obj.y + 64 },
        ];
        for (const c of altCandidates) {
          const keyCord = `${c.x},${c.y}`;
          if (map.walls && map.walls[keyCord]) continue;
          const sunny = map.gameObjects.Sunny;
          if (sunny && c.x === sunny.x && c.y === sunny.y) continue;
          let conflict = false;
          for (const k of Object.keys(map.gameObjects)) {
            if (k === key) continue;
            if (k.startsWith('peer_') || k.startsWith('npc_') || k.startsWith('wander_')) {
              const p = map.gameObjects[k];
              if (p && p.x === c.x && p.y === c.y) { conflict = true; break; }
            }
          }
          if (!conflict) { picked = c; break; }
        }
      }

      if (picked) {
        // if picked tile contains a Door object, open it and schedule moving through
        const doorAt = Object.values(map.gameObjects).find(o => o instanceof Doors && o.x === picked.x && o.y === picked.y);
        if (doorAt) {
          try {
            // open the door visually
            doorAt.open();

            // set wanderer target to the door tile so it walks into it
            obj.targetX = picked.x;
            obj.targetY = picked.y;

            // reserve that target tile for this wanderer
            reserveTile(map, key, obj.targetX, obj.targetY);

            // record wanderer entering door in state and randomizer
            const dest = doorAt.mapToChange || null;
            state.inDoor = { destMap: dest, enteredAt: Date.now(), fromMap: null };
            window._wanderRandomizer[id] = { destMap: dest, enteredAt: Date.now(), fromMap: null };

            // after the wanderer reaches the door tile, trigger the map change
            const checkEnterInterval = setInterval(() => {
              if (!map || !map.gameObjects) { clearInterval(checkEnterInterval); return; }
              if (obj.x === picked.x && obj.y === picked.y) {
                clearInterval(checkEnterInterval);
                // snapshot wanderers and followers before changing map so they can be restored on new map
                try { if (typeof window._snapshotFollowers === "function") window._snapshotFollowers(map); } catch (e) {}
                try { if (typeof window._snapshotWanderers === "function") window._snapshotWanderers(map); } catch (e) {}

                // change map using TriggersInit updateMap if available (this will re-create map and then restore wanderers)
                try {
                  if (map.overworld && map.overworld.TriggersInit) {
                    map.overworld.TriggersInit.updateMap(dest);
                  } else {
                    // fallback: attempt direct startMap if TriggersInit not present
                    if (window.MapsConfig && window.MapsConfig[dest] && map.overworld) {
                      map.overworld.startMap(window.MapsConfig[dest]);
                      map.overworld.startTriggers();
                      map.overworld.directionInput.init({ map: map.overworld.map });
                    }
                  }
                } catch (e) {
                  console.warn("wanderer triggered door map change failed", e);
                }

                // mark that wanderer has been handled; we keep state.inDoor so _restoreWanderers can place them in new map
              }
            }, 120);
          } catch (e) {
            // if anything fails, just set the target normally and reserve
            obj.targetX = picked.x;
            obj.targetY = picked.y;
            reserveTile(map, key, obj.targetX, obj.targetY);
          }
        } else {
          obj.targetX = picked.x;
          obj.targetY = picked.y;
          // reserve target tile for this wanderer to avoid collisions
          reserveTile(map, key, obj.targetX, obj.targetY);

          // small direction inference
          const dx = picked.x - obj.x, dy = picked.y - obj.y;
          if (Math.abs(dx) > Math.abs(dy)) obj.direction = dx > 0 ? 'right' : 'left';
          else obj.direction = dy > 0 ? 'down' : 'up';
        }
      } else {
        // no move available: keep position but schedule next attempt
        obj.targetX = obj.x;
        obj.targetY = obj.y;
        reserveTile(map, key, obj.x, obj.y);
      }
      state.nextMoveAt = now + 600 + Math.random() * 1400; // slightly slower cadence to reduce twitch
    });
  } catch (e) {}
}, 800);

// new helper to create chat UI and wire websim-only functionality
function setupChatUI(enabled, room) {
  // avoid inserting twice
  if (document.getElementById('chat-wrapper')) return;

  // --- simplified: no crypto/encryption ---

  const chatHtml = `
    <div id="chat-wrapper" class="${enabled ? 'enabled' : 'disabled'}">
      <div id="chat-toggle">CHAT</div>
      <div id="chat-panel" style="display:none;">
        <div id="chat-header">
          <div id="chat-title">Chat</div>
          <div id="chat-close">✕</div>
        </div>
        <div id="chat-messages"></div>
        <div id="chat-input-row">
          <input id="chat-input" type="text" placeholder="${enabled ? 'Type a message...' : 'Chat unavailable'}" ${enabled ? '' : 'disabled'}>
          <button id="chat-send" ${enabled ? '' : 'disabled'}>Send</button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', chatHtml);

  const wrapper = document.getElementById('chat-wrapper');
  const toggle = document.getElementById('chat-toggle');
  const panel = document.getElementById('chat-panel');
  const close = document.getElementById('chat-close');
  const messages = document.getElementById('chat-messages');
  const input = document.getElementById('chat-input');
  const send = document.getElementById('chat-send');

  // runtime storage for name
  window.chatName = window.chatName || null;
  window.chatEnabled = enabled && !!room;

  // playback helper to avoid uncaught promise issues
  function safePlay(sound) {
    try {
      if (!sound) return;
      sound.currentTime = 0;
      const p = sound.play();
      if (p && typeof p.then === 'function') {
        p.catch(() => {}); // swallow play rejection
      }
    } catch (e) {}
  }

  // If Websim not available, also listen for Multi presence broadcasts (P2P/server fallback)
  if (!enabled) {
    try {
      Multi.onPresence((payload) => {
        if (!payload || payload.type !== 'chat') return;
        const name = payload.name || 'Anon';
        const text = payload.text || '';
        const senderId = payload.clientId || payload.client || payload.from || null;
        const localId = (room && room.clientId) ? room.clientId : (window.localClientId || null);
        if (senderId && localId && senderId === localId) return;
        appendMessage(name, text, false);
        safePlay(window.SFX && window.SFX.text);
        showChatDialogue(name, text, false);
      });
    } catch (e) { /* ignore */ }
  }

  function appendMessage(name, text, fromMe) {
    const div = document.createElement('div');
    div.className = 'chat-line' + (fromMe ? ' me' : '');
    div.innerHTML = `<span class="chat-name">${escapeHtml(name)}:</span> <span class="chat-text">${escapeHtml(text)}</span>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  // basic escaping
  function escapeHtml(s) {
    if (s === undefined || s === null) return '';
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // NAME MODAL (Omori-style) inserted top-center; shown once on first open
  function ensureNameModal() {
    return new Promise((resolve) => {
      if (window.chatName) return resolve(window.chatName);

      // if modal already exists, don't create again
      if (document.getElementById('chat-name-modal')) {
        const existingInput = document.getElementById('chat-name-input');
        existingInput.focus();
        return resolve(window.chatName || '');
      }

      const modalHtml = `
        <div id="chat-name-modal">
          <div id="chat-name-box">
            <div id="chat-name-title">Enter your name</div>
            <input id="chat-name-input" maxlength="24" placeholder="Player" />
            <div id="chat-name-buttons">
              <button id="chat-name-confirm">OK</button>
              <button id="chat-name-cancel">Cancel</button>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHtml);

      const modal = document.getElementById('chat-name-modal');
      const nameInput = document.getElementById('chat-name-input');
      const confirm = document.getElementById('chat-name-confirm');
      const cancel = document.getElementById('chat-name-cancel');

      function closeModal(save) {
        const val = nameInput.value.trim();
        if (save) {
          window.chatName = (val || "Player").slice(0,24);
        }
        modal.remove();
        resolve(window.chatName);
      }

      confirm.addEventListener('click', () => closeModal(true));
      cancel.addEventListener('click', () => closeModal(false));
      nameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') closeModal(true);
        if (e.key === 'Escape') closeModal(false);
      });

      // focus input
      nameInput.focus();
    });
  }

  // toggle
  toggle.addEventListener('click', async () => {
    if (!window.chatEnabled) {
      const r = (typeof Multi._websimRoom === 'function') ? Multi._websimRoom() : null;
      const ok = r && typeof r.send === 'function';
      if (!ok) {
        wrapper.classList.add('unavailable');
        setTimeout(() => wrapper.classList.remove('unavailable'), 700);
        return;
      } else {
        window.chatEnabled = true;
        room = r;
        attachRoomListener(room);
      }
    }

    const nm = await ensureNameModal();
    panel.style.display = (panel.style.display === 'none') ? 'flex' : 'none';
    if (panel.style.display !== 'none') {
      input.focus();
      appendMessage('System', `You are chatting as "${nm}".`, true);
    }
  });

  close.addEventListener('click', () => {
    panel.style.display = 'none';
  });

  // send handler
  async function doSend() {
    if (!window.chatEnabled || !room) return;
    const text = (input.value || "").trim();
    if (!text) return;
    const name = await ensureNameModal();

    const outObj = { type: 'chat', name, text, clientId: (room && room.clientId) ? room.clientId : (window.localClientId || null) };

    try {
      // prefer websim send when available
      if (room && typeof room.send === 'function') {
        room.send(outObj);
      } else {
        // fallback to Multi broadcast
        try { Multi.broadcastPresence(outObj); } catch (e) {}
      }
      appendMessage(name, text, true);
      safePlay(window.SFX && window.SFX.text);
    } catch (e) {
      console.warn("Chat send failed", e);
      appendMessage('System', 'Failed to send message.', true);
    }
    input.value = '';
  }

  send.addEventListener('click', doSend);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doSend();
  });

  // listen for incoming chat messages from websim room if available
  function attachRoomListener(r) {
    if (!r) return;
    if (r._chatListenerAttached) return;
    r._chatListenerAttached = true;

    try {
      const prev = r.onmessage;
      r.onmessage = async (ev) => {
        try {
          const data = ev.data || {};
          if (data.type === 'chat') {
            // expect plaintext name/text fields
            if (data.name && data.text) {
              const senderId = data.clientId || data.client || data.from || null;
              const roomClientId = (r.clientId || window.localClientId || null);
              if (senderId && roomClientId && senderId === roomClientId) {
                // skip server echo
              } else {
                appendMessage(data.name, data.text, false);
                safePlay(window.SFX && window.SFX.text);
                showChatDialogue(data.name, data.text, false);
              }
            }
          } else if (prev && typeof prev === 'function') {
            try { prev(ev); } catch (e) {}
          }
        } catch (e) {}
      };
    } catch (e) {
      // best effort, ignore
    }
  }

  if (window.chatEnabled && room) {
    attachRoomListener(room);
  }

  if (!enabled) {
    wrapper.classList.add('disabled');
  }
}

// new helper to create a bottom-right active player box (websim-only, safe no-op otherwise)
function setupPlayerBox(enabled, room) {
  // avoid inserting twice
  if (document.getElementById('playerbox-wrapper')) return;

  const html = `
    <div id="playerbox-wrapper" class="${enabled ? 'enabled' : 'disabled'}">
      <div id="playerbox-title">Players</div>
      <div id="playerbox-list">${enabled ? '<div class="player-empty">Loading...</div>' : '<div class="player-empty">Websim unavailable</div>'}</div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', html);

  const wrapper = document.getElementById('playerbox-wrapper');
  const list = document.getElementById('playerbox-list');

  function renderPlayers(players) {
    if (!list) return;
    list.innerHTML = '';
    const entries = Object.entries(players || {});
    if (!entries.length) {
      list.innerHTML = '<div class="player-empty">No players</div>';
      return;
    }
    for (const [id, p] of entries) {
      const name = (p && p.username) ? p.username : (p && p.name) ? p.name : ('#' + id.slice(0,6));
      const avatar = (p && p.avatarUrl) ? `<img class="player-avatar" src="${p.avatarUrl}" alt="">` : '<div class="player-avatar placeholder"></div>';
      const el = document.createElement('div');
      el.className = 'player-entry';
      el.innerHTML = `${avatar}<div class="player-name">${escapeHtml(name)}</div>`;
      list.appendChild(el);
    }
  }

  function escapeHtml(s) {
    if (s === undefined || s === null) return '';
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // If not enabled, keep visually disabled and return
  if (!enabled || !room) {
    wrapper.classList.add('disabled');
    return;
  }

  // if a Websim room is provided, try to use subscribePresence if available, otherwise listen to onmessage fallbacks
  try {
    // prefer subscribePresence which provides full presence object
    if (typeof room.subscribePresence === 'function') {
      // initial snapshot may not be immediate; provide safe empty until update
      renderPlayers(room.peers || {});
      room.subscribePresence((presenceObj) => {
        try {
          // presenceObj can be mapping clientId => presence; if room.peers exists use that instead
          if (room.peers && Object.keys(room.peers).length) {
            renderPlayers(room.peers);
          } else {
            // convert presenceObj into a UI-friendly mapping
            const normalized = {};
            Object.entries(presenceObj || {}).forEach(([k, v]) => {
              normalized[k] = { username: v.username || v.name || ('#'+k.slice(0,6)), avatarUrl: v.avatarUrl || '' };
            });
            renderPlayers(normalized);
          }
        } catch (e) {}
      });
    } else if (typeof room.onmessage === 'function') {
      // fallback: listen to messages and maintain a simple map
      const players = {};
      // if room exposes peers, seed from it
      if (room.peers) {
        Object.assign(players, room.peers);
        renderPlayers(players);
      }
      const prev = room.onmessage;
      room.onmessage = (ev) => {
        try {
          const data = ev.data || {};
          if (data.type === 'connected' || data.type === 'player' || data.type === 'presence') {
            const id = data.clientId || data.client || data.from || data.clientId;
            if (id) {
              players[id] = { username: data.username || data.name || ('#'+id.slice(0,6)), avatarUrl: data.avatarUrl || '' };
              renderPlayers(players);
            }
          } else if (data.type === 'disconnected') {
            const id = data.clientId || data.client || data.from;
            if (id && players[id]) { delete players[id]; renderPlayers(players); }
          }
        } catch (e) {}
        if (prev && typeof prev === 'function') prev(ev);
      };
    }
  } catch (e) {
    wrapper.classList.add('disabled');
  }
}

function showChatDialogue(name, text, fromMe) {
  try {
    // basic escaping (local to this function)
    function escapeHtml(s) {
      if (s === undefined || s === null) return '';
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    // prefer inserting chat dialogue into the in-game description container so it scales with the game.
    // If the game container and its discript-wrapper exist, use that; otherwise fall back to body.
    const inGameWrapper = document.querySelector('.game-container #discript-wrapper');
    const container = inGameWrapper || document.getElementById('discript-wrapper') || document.body;

    // remove any existing chat-style description inserted by this function
    const prev = document.getElementById('chat-dialogue-description');
    if (prev) prev.remove();

    const pattern = `
      <div id="chat-dialogue-description" class="chat-dialogue-description">
        <div id="chat-dialogue-text"><span class="chat-name">${escapeHtml(name)}:</span> ${escapeHtml(text)}</div>
        <div id="chat-dialogue-pointer"><img id="pointer" src="./sprites/others/pointer.png" alt=""></div>
      </div>
    `;

    // insert at same place description boxes appear so chat visually matches
    if (container === document.body) {
      document.body.insertAdjacentHTML('beforeend', pattern);
    } else {
      // place at start of in-game wrapper so it inherits the game-container transform/scale
      container.insertAdjacentHTML('afterbegin', pattern);
    }

    const el = document.getElementById('chat-dialogue-description');

    // auto-hide after 2.6s and use same close animation as descriptions
    setTimeout(() => {
      try {
        if (!el) return;
        el.classList.add('closing');
        el.addEventListener('animationend', () => {
          try { el.remove(); } catch (e) {}
        }, { once: true });
      } catch (e) {}
    }, 2600);
  } catch (e) {
    console.warn("showChatDialogue failed", e);
  }
}