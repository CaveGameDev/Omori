class Overworld {
  constructor(config) {
    this.overworld = null;
    this.element = config.element;
    this.canvas = this.element.querySelector(".game-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.map = null;
  }

  gameLoopStepWork() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    Object.values(this.map.gameObjects).forEach((object) => {
      object.update({
        arrow: this.directionInput.direction,
        map: this.map,
      });
    });

    const cameraPerson = this.map.gameObjects.Sunny;
    
    this.map.drawLowerImage(this.ctx, cameraPerson);

    Object.values(this.map.gameObjects).forEach((object) => {
      object.sprite.draw(this.ctx, cameraPerson);
    });

    this.map.drawUpperImage(this.ctx, cameraPerson);
  }

  startGameLoop() {

    let previousMs;
    const step = 1/60;

    const stepFun = (timestampMs) => {
      
      if(previousMs === undefined){
        previousMs = timestampMs;
      }

      let delta = (timestampMs - previousMs) / 1000;
      while (delta >= step) {
        this.gameLoopStepWork();
        delta -= step;
      }
      previousMs = timestampMs - delta * 1000;

      requestAnimationFrame(stepFun);
    };
    requestAnimationFrame(stepFun);
  }

  startMap(mapConfig) {
    this.map = new OverworldMaping(mapConfig);
    this.map.overworld = this;

    // store global reference to active overworld for selector updates
    window.currentOverworld = this;

    // expose a friendly name on the map object if provided (try to infer from MapsConfig)
    try {
      for (const k of Object.keys(window.MapsConfig || {})) {
        const cfg = window.MapsConfig[k];
        if (cfg && cfg.lowerSrc === mapConfig.lowerSrc) {
          this.map._mapKey = k;
          break;
        }
      }
    } catch (e) {}

    // If a selected character exists, update Sunny sprite source in the freshly created map
    if (window.selectedChar && this.map && this.map.gameObjects && this.map.gameObjects.Sunny && this.map.gameObjects.Sunny.sprite) {
      this.map.gameObjects.Sunny.sprite.image.src = window.selectedChar;
    }

    // After a new map has been created, restore any follower NPCs persisted across maps
    try {
      if (typeof window._restoreFollowers === 'function') {
        // restoreFollowers expects the OverworldMaping instance
        window._restoreFollowers(this.map);
      }
    } catch (e) {}

    // Also restore wanderers if any
    try {
      if (typeof window._restoreWanderers === 'function') {
        window._restoreWanderers(this.map);
      }
    } catch (e) {}
  }

  startTriggers() {
    this.TriggersInit = new TriggersInit({ map: this.map }, this.ctx, this.canvas);
  }

  startDirectionInput() {
    this.directionInput = new DirectionInput();
    this.directionInput.init({ map: this.map });
  }

  darkenScreen() {
    this.ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  init() {
    if (!window.MapsConfig || !window.MapsConfig.SunnyRoom) {
      console.error("MapsConfig or MapsConfig.SunnyRoom is not available yet.");
      return;
    }

    this.startMap(window.MapsConfig.SunnyRoom);
    this.startTriggers();
    this.startDirectionInput();
    this.startGameLoop();
  }
}

