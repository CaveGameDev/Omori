class OverworldMaping {
  constructor(config) {
    this.gameObjects = config.gameObjects;
    this.overworld = null;
    this.walls = config.walls || {};
    this.doors = config.doors || {};
    this.triggers = config.triggers || {};

    this.lowerImage = new Image();
    this.lowerImage.src = config.lowerSrc;

    this.upperImage = new Image();
    this.upperImage.src = config.upperSrc;

    // mark maps that should have permanent walls (STREET uses faraway/map13.png)
    this._permanentWalls = !!(config.lowerSrc && config.lowerSrc.indexOf('faraway/map13.png') !== -1);
 
  }

  drawLowerImage(ctx, cameraPerson) {
    ctx.drawImage(
      this.lowerImage,
      utils.withGrid(7) - cameraPerson.x,
      utils.withGrid(10) - cameraPerson.y
    );
  }

  drawUpperImage(ctx, cameraPerson) {
    ctx.drawImage(
      this.upperImage,
      utils.withGrid(7) - cameraPerson.x,
      utils.withGrid(10) - cameraPerson.y
    );
  }

  

  
  isSpaceTaken(currentX, currentY, direction) {
    const { x, y } = utils.nextPosition(currentX, currentY, direction);
    return this.walls[`${x},${y}`] || false;
  }

  addWall(x, y) {
    this.walls[`${x},${y}`] = true;
  }

  removeWall(x, y) {
    // If this map has permanent walls (STREET), ignore attempts to remove walls.
    if (this._permanentWalls) return;
    delete this.walls[`${x},${y}`];
  }

  moveWall(wasX, wasY, direction) {
    // Prevent moving walls on permanent-wall maps (STREET) to keep collisions always enabled.
    if (this._permanentWalls) return;
    this.removeWall(wasX, wasY);
    const { x, y } = utils.nextPosition(wasX, wasY, direction);
    this.addWall(x, y);
    
  }
}


