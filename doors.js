class Doors extends GameObject {
  constructor(config) {
    super(config);
    this.defaultAnimation = "idle",
    this.interactionKey = "KeyZ";
    this.mapToChange = config.changeMap;

    this.sprite = new Sprite({
      src: config.src,
      gameObject: this,
      animations: config.animations || {
        "idle"    : [[1, 0]], 
        "opening" : [[1, 0],[3, 0],[5, 0],[7, 0]],
      },
    });

    // If map config requests an invisible door, give the sprite a tiny transparent processedCanvas
    if (config.invisible) {
      try {
        const c = document.createElement('canvas');
        c.width = 1;
        c.height = 1;
        // leave canvas transparent (no drawing)
        this.sprite.processedCanvas = c;
      } catch (e) {
        // ignore any failures, door will render normally if we can't create the canvas
      }
    }

    // Special-case: hide texture for the BACKYARD1 door by giving it a transparent processedCanvas
    if (config.changeMap === "BACKYARD1") {
      try {
        const c2 = document.createElement('canvas');
        c2.width = 1;
        c2.height = 1;
        // transparent tiny canvas to effectively make this door invisible
        this.sprite.processedCanvas = c2;
      } catch (e) {
        // ignore and fall back to normal rendering if canvas creation fails
      }
    }

    this.customAnimation = this.defaultAnimation || "idle";
    this.isOpening = false;
  }
 
  update() {
    this.sprite.setAnimation(this.customAnimation);
  }

  open() {
    if (!this.isOpening) {
      this.isOpening = true;  
      this.customAnimation = "opening"; 
      setTimeout(() => {
        this.isOpening = false;  
        this.customAnimation = "idle";  
      }, 1000);
    }
  }
}
