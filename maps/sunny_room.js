// sunny_room.js - SunnyRoom map
(function() {
  window.MapsConfig = window.MapsConfig || {};

  window.MapsConfig.SunnyRoom = {
    lowerSrc: "./sprites/places/sunnyroom.png",
    upperSrc: "./sprites/places/sunnyroom-layout.png",
    doorsSrc: "",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(4),
        y: utils.withGrid(3),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),
    },

    triggers: {
      [utils.asGridCord(1, 7)]: ['onStepTrigger', 'HouseStairs'],
      [utils.asGridCord(0, 2)]: ['onPressTrigger', 'info', window.textConfig.shelf],
      [utils.asGridCord(1, 2)]: ['onPressTrigger', 'info', window.textConfig.pc],
      [utils.asGridCord(2, 2)]: ['onPressTrigger', 'info', window.textConfig.phone],
      [utils.asGridCord(3, 2)]: ['onPressTrigger', 'info', (window.textConfig.stickers && window.textConfig.stickers.sticker1) ? window.textConfig.stickers.sticker1[0] : ""],
      [utils.asGridCord(4, 2)]: ['onPressTrigger', 'info', window.textConfig.lamp],
      [utils.asGridCord(5, 3)]: ['onPressTrigger', 'info', window.textConfig.bed],
      [utils.asGridCord(6, 2)]: ['onPressTrigger', 'info', window.textConfig.wardrobe],
      [utils.asGridCord(6, 6)]: ['onPressTrigger', 'info', window.textConfig.flovers],
      [utils.asGridCord(4, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(3, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(2, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(0, 6)]: ['onPressTrigger', 'info', window.textConfig.table],
      [utils.asGridCord(0, 4)]: ['onPressTrigger', 'info', window.textConfig.boxes],
    },

    walls: {
      [utils.asGridCord(0, 2)]: true,
      [utils.asGridCord(1, 2)]: true,
      [utils.asGridCord(2, 2)]: true,
      [utils.asGridCord(3, 2)]: true,
      [utils.asGridCord(4, 2)]: true,
      [utils.asGridCord(5, 3)]: true,
      [utils.asGridCord(6, 2)]: true,
      [utils.asGridCord(7, 3)]: true,
      [utils.asGridCord(7, 4)]: true,
      [utils.asGridCord(7, 5)]: true,
      [utils.asGridCord(6, 6)]: true,
      [utils.asGridCord(5, 7)]: true,
      [utils.asGridCord(4, 6)]: true,
      [utils.asGridCord(3, 6)]: true,
      [utils.asGridCord(2, 6)]: true,
      [utils.asGridCord(2, 7)]: true,
      [utils.asGridCord(1, 8)]: true,
      [utils.asGridCord(0, 7)]: true,
      [utils.asGridCord(0, 6)]: true,
      [utils.asGridCord(-1, 5)]: true,
      [utils.asGridCord(0, 4)]: true,
      [utils.asGridCord(-1, 3)]: true,
    },
  };
})();