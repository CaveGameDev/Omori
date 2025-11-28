class Sprite {
  constructor(config) {
    this.image = new Image();
    this.image.src = config.src;
    this.currentAnimation = "idle-down";
    this.currentAnimationFrame = 0;
    this.animationFrameLimit = 10;
    this.animationFrameProgress = this.animationFrameLimit;
    this.gameObject = config.gameObject;
    this.offsetY = config.offsetY || 0;
    
    this.processedCanvas = null; // canvas with red made transparent

    this.image.onload = () => {
      this.isLoaded = true;
      // create processed canvas where we make "red" made transparent (and kel-specific yellow)
      try {
        const w = this.image.width;
        const h = this.image.height;
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const cx = c.getContext('2d');
        cx.imageSmoothingEnabled = false;
        cx.drawImage(this.image, 0, 0);

        // attempt to process pixels (filter strong red, not pink)
        try {
          const imgData = cx.getImageData(0, 0, w, h);
          const data = imgData.data;
          const isKel = (this.image.src || "").toLowerCase().includes('kel.png');
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i+1], b = data[i+2];
            // "red" detection: strong red channel, much lower green/blue (filters red but not pink)
            if (r > 200 && g < 120 && b < 120) {
              data[i+3] = 0; // make transparent
            }
            // kel-specific: filter yellow-ish pixels (strong red and green, lower blue)
            if (isKel && r > 200 && g > 200 && b < 150) {
              data[i+3] = 0; // make transparent for kel.png
            }
          }
          cx.putImageData(imgData, 0, 0);
          this.processedCanvas = c;
        } catch (e) {
          // if pixel access fails (CORS), don't block — leave processedCanvas null
          this.processedCanvas = null;
        }
      } catch (e) {
        this.processedCanvas = null;
      }
    };


    this.animations = config.animations || {
      "idle-down" : [[1, 0]],
      "idle-left" : [[1, 1]],
      "idle-right": [[1, 2]],
      "idle-up"   : [[1, 3]],
      "walk-down" : [[0, 0],[1, 0],[2, 0],[1, 0]],
      "walk-left" : [[0, 1],[1, 1],[2, 1],[1, 1]],
      "walk-right": [[0, 2],[1, 2],[2, 2],[1, 2]],
      "walk-up"   : [[0, 3],[1, 3],[2, 3],[1, 3]],
    };
    // if true, draw the entire source image instead of using sprite-sheet frame coordinates.
    // Useful for single-frame sit images that are full images (e.g. sit/sunny_sit.png)
    this.fullImageMode = config.fullImageMode || false;
  }

  get frame() {
    return this.animations[this.currentAnimation][this.currentAnimationFrame];
  }

  setAnimation(key) {
    if (this.currentAnimation !== key) {
      this.currentAnimation = key;
      this.currentAnimationFrame = 0;
      this.animationFrameProgress = this.animationFrameLimit;
    }
  }

  updateAnimationProgress() {
    if (this.animationFrameProgress > 0) {
      this.animationFrameProgress -= 1;
      return;
    }

    this.animationFrameProgress = this.animationFrameLimit;
    this.currentAnimationFrame += 1;

    if (this.frame == undefined) {
      this.currentAnimationFrame = 0;
    }
  }

  draw(ctx, cameraPerson) {
    const x = this.gameObject.x + utils.withGrid(7) - cameraPerson.x;
    const y = this.gameObject.y + (this.gameObject.offsetY || 0) + utils.withGrid(10) - cameraPerson.y;


    const [fremeX, frameY] = this.frame;

    const sourceX = fremeX * 32;
    const sourceY = frameY * 32;

    // If fullImageMode is enabled, render the full processedCanvas/image instead of a 32x32 frame.
    if (this.isLoaded && this.fullImageMode) {
      const drawSource = this.processedCanvas || this.image;
      try {
        // allow optional sitScale for sit-mode downscaling; default to 1
        const scale = (typeof this.sitScale === 'number' && this.sitScale > 0) ? this.sitScale : 1;
        const drawW = Math.round(drawSource.width * scale);
        const drawH = Math.round(drawSource.height * scale);

        // draw at scaled size
        ctx.drawImage(drawSource, 0, 0, drawSource.width, drawSource.height, x, y, drawW, drawH);
      } catch (e) {
        // fallback to safe frame-based draw if something goes wrong
        if (this.isLoaded && this.processedCanvas) {
          ctx.drawImage(this.processedCanvas, sourceX, sourceY, 32, 32, x, y, 32, 32);
        } else if (this.isLoaded) {
          ctx.drawImage(this.image, sourceX, sourceY, 32, 32, x, y, 32, 32);
        }
      }
      this.updateAnimationProgress();
      return;
    }

    // If we created a processed canvas (red-filtered), draw from it; otherwise draw original image.
    if (this.isLoaded && this.processedCanvas) {
      ctx.drawImage(this.processedCanvas,
        sourceX, sourceY, 32, 32,
        x, y, 32, 32
      );
    } else if (this.isLoaded) {
      ctx.drawImage(this.image, 
        sourceX, 
        sourceY, 
        32, 
        32, 
        x, 
        y, 
        32, 
        32
      );
    }

    this.updateAnimationProgress();
  }
}
