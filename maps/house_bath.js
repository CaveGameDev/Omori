// house_bath.js - HouseBath map
(function() {
  window.MapsConfig = window.MapsConfig || {};

  window.MapsConfig.HouseBath = {
    lowerSrc: "./sprites/places/housebath.png",
    upperSrc: "./sprites/places/housebath-layout.png",
    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(4),
        y: utils.withGrid(7),
        src: "./sprites/chars/sunny.png",
        direction: "up",
        offsetY: -6,
      }),
    },

    triggers: {
      [utils.asGridCord(4, 7)]: ['onStepTrigger', 'HouseStairs'],
      [utils.asGridCord(3, 2)]: ['onPressTrigger', 'info', "Mirror here"],
      [utils.asGridCord(0, 2)]: ['onPressTrigger', 'info', window.textConfig.toilet],
      [utils.asGridCord(1, 2)]: ['onPressTrigger', 'info', window.textConfig.toiletshelf],
      [utils.asGridCord(2, 2)]: ['onPressTrigger', 'info', (window.textConfig.stickers && window.textConfig.stickers.sticker2) ? window.textConfig.stickers.sticker2[0] : ""],
      [utils.asGridCord(4, 2)]: ['onPressTrigger', 'info', window.textConfig.bathtub],
      [utils.asGridCord(5, 2)]: ['onPressTrigger', 'info', window.textConfig.bathtub],
      [utils.asGridCord(5, 6)]: ['onPressTrigger', 'info', window.textConfig.flovers],
    },

    walls: {
      [utils.asGridCord(0, 2)]: true,
      [utils.asGridCord(1, 2)]: true,
      [utils.asGridCord(2, 2)]: true,
      [utils.asGridCord(3, 2)]: true,
      [utils.asGridCord(4, 2)]: true,
      [utils.asGridCord(5, 2)]: true,
      [utils.asGridCord(6, 3)]: true,
      [utils.asGridCord(6, 4)]: true,
      [utils.asGridCord(6, 5)]: true,
      [utils.asGridCord(5, 6)]: true,
      [utils.asGridCord(5, 7)]: true,
      [utils.asGridCord(4, 8)]: true,
      [utils.asGridCord(3, 7)]: true,
      [utils.asGridCord(2, 7)]: true,
      [utils.asGridCord(1, 7)]: true,
      [utils.asGridCord(0, 7)]: true,
      [utils.asGridCord(-1, 6)]: true,
      [utils.asGridCord(-1, 5)]: true,
      [utils.asGridCord(-1, 4)]: true,
      [utils.asGridCord(-1, 3)]: true,
    },
  };
})();