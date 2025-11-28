// parents_room.js - ParentsRoom map
(function() {
  window.MapsConfig = window.MapsConfig || {};

  window.MapsConfig.ParentsRoom = {
    lowerSrc: "./sprites/places/parentsroom.png",
    upperSrc: "./sprites/places/parentsroom-layout.png",
    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(5),
        y: utils.withGrid(7),
        src: "./sprites/chars/sunny.png",
        direction: "up",
        offsetY: -6,
      }),
    },

    triggers: {
      [utils.asGridCord(5, 7)]: ['onStepTrigger', 'HouseStairs'],
      [utils.asGridCord(0, 2)]: ['onPressTrigger', 'info', window.textConfig.lamp],
      [utils.asGridCord(1, 3)]: ['onPressTrigger', 'info', window.textConfig.mombed],
      [utils.asGridCord(1, 4)]: ['onPressTrigger', 'info', window.textConfig.mombed],
      [utils.asGridCord(2, 4)]: ['onPressTrigger', 'info', window.textConfig.mombed],
      [utils.asGridCord(2, 3)]: ['onPressTrigger', 'info', window.textConfig.mombed],
      [utils.asGridCord(3, 2)]: ['onPressTrigger', 'info', window.textConfig.photos],
      [utils.asGridCord(4, 3)]: ['onPressTrigger', 'info', window.textConfig.basket],
      [utils.asGridCord(5, 2)]: ['onPressTrigger', 'info', window.textConfig.eshelf],
      [utils.asGridCord(6, 3)]: ['onPressTrigger', 'info', window.textConfig.flovers],
      [utils.asGridCord(6, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(1, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(0, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
    },

    walls: {
      [utils.asGridCord(0, 2)]: true,
      [utils.asGridCord(1, 3)]: true,
      [utils.asGridCord(1, 4)]: true,
      [utils.asGridCord(2, 4)]: true,
      [utils.asGridCord(2, 3)]: true,
      [utils.asGridCord(3, 2)]: true,
      [utils.asGridCord(4, 3)]: true,
      [utils.asGridCord(5, 2)]: true,
      [utils.asGridCord(6, 3)]: true,
      [utils.asGridCord(7, 4)]: true,
      [utils.asGridCord(7, 5)]: true,
      [utils.asGridCord(6, 6)]: true,
      [utils.asGridCord(6, 7)]: true,
      [utils.asGridCord(5, 8)]: true,
      [utils.asGridCord(4, 7)]: true,
      [utils.asGridCord(3, 7)]: true,
      [utils.asGridCord(2, 7)]: true,
      [utils.asGridCord(1, 6)]: true,
      [utils.asGridCord(0, 6)]: true,
      [utils.asGridCord(-1, 5)]: true,
      [utils.asGridCord(-1, 4)]: true,
      [utils.asGridCord(-1, 3)]: true,
    },
  };
})();