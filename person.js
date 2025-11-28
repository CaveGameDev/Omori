class Person extends GameObject {
  constructor(config) {
    super(config);
    this.offsetY = config.offsetY || 0;
    this.movingProgressRemaining = 0;
    this.isPlayerControled = config.isPlayerControled || false;
    this.directionUpdate = {
      up:     ["y",-1],
      down:   ["y", 1],
      left:   ["x",-1],
      right:  ["x", 1],
    };

    // smoothing targets for remote peers (to reduce flicker)
    this.isRemote = !!config.isRemote; // optional flag may be set by creator
    this.targetX = this.x;
    this.targetY = this.y;
    this.remoteSmoothingSpeed = config.remoteSmoothingSpeed || 4; // pixels per update
  }

  update(state) {
    if (this.isRemote) {
      // Smoothly approach target position (helps reduce teleport/flicker)
      const dx = this.targetX - this.x;
      const dy = this.targetY - this.y;

      // If far, snap small distance per update, use remoteSmoothingSpeed but avoid overshooting to reduce jitter
      if (Math.abs(dx) > 0 || Math.abs(dy) > 0) {
        const moveX = Math.sign(dx) * Math.min(Math.abs(dx), Math.max(1, this.remoteSmoothingSpeed));
        const moveY = Math.sign(dy) * Math.min(Math.abs(dy), Math.max(1, this.remoteSmoothingSpeed));
        // only apply move if it meaningfully changes position (prevents micro oscillation)
        if (moveX !== 0 || moveY !== 0) {
          this.x += moveX;
          this.y += moveY;
        }

        // derive direction for animation based on movement
        if (Math.abs(moveX) > Math.abs(moveY)) {
          this.direction = moveX > 0 ? 'right' : 'left';
        } else if (Math.abs(moveY) > 0) {
          this.direction = moveY > 0 ? 'down' : 'up';
        }

        // show walking animation while moving
        this.movingProgressRemaining = 1; // small non-zero to trigger walk animation frame
      } else {
        this.movingProgressRemaining = 0;
      }
    }

    if (this.movingProgressRemaining > 0 && !this.isRemote) {
      this.updatePosition(state);
    } else if (!this.isRemote) {
      if (this.isPlayerControled && state.arrow) {
        this.startBehavior(state, {
          type: "walk",
          direction: state.arrow,
        });
      }
      this.updateSprite(state);
    } else {
      // remote player: update sprite based on smoothing movement
      this.updateSprite(state);
    }
  }

  startBehavior(state, behavior) {
    this.direction = behavior.direction;
    if (behavior.type === "walk") {
      if (state.map.isSpaceTaken(this.x, this.y, this.direction)) {
        return;
      }
      state.map.moveWall(this.x, this.y, this.direction);
      this.movingProgressRemaining = 8; // 4/8/16
    }
  }

  updatePosition(state) {
    const [property, change] = this.directionUpdate[this.direction];
    this[property] += change * 4; // 8/4/2
    this.movingProgressRemaining -= 1;


    if (this.movingProgressRemaining === 0) {
      state.map.overworld.TriggersInit.checkTrigger("onStepTrigger");
    }
  }
  

  updateSprite(state) {
    if (this.movingProgressRemaining > 0) {
      this.sprite.setAnimation("walk-" + this.direction);
      return;
    }
    this.sprite.setAnimation("idle-" + this.direction);
  }
}
