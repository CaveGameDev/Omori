// house_diner.js - HouseDiner map
(function() {
  window.MapsConfig = window.MapsConfig || {};

  window.MapsConfig.HouseDiner = {
    lowerSrc: "./sprites/places/housediner.png",
    upperSrc: "./sprites/places/housediner-layout.png",
    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(8),
        y: utils.withGrid(5),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),
    },

    triggers: {
      [utils.asGridCord(8, 5)]: ['onStepTrigger', 'HouseHall', 'noSFX'],
      [utils.asGridCord(0, 3)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(0, 7)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(0, 8)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(6, 7)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(5, 8)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(5, 2)]: ['onPressTrigger', 'info', window.textConfig.drawer],
      [utils.asGridCord(6, 2)]: ['onPressTrigger', 'info', window.textConfig.momshelf],
    },

    walls: {
      [utils.asGridCord(1, 2)]: true,
      [utils.asGridCord(2, 2)]: true,
      [utils.asGridCord(3, 2)]: true,
      [utils.asGridCord(4, 2)]: true,
      [utils.asGridCord(5, 2)]: true,
      [utils.asGridCord(6, 2)]: true,
      [utils.asGridCord(7, 3)]: true,
      [utils.asGridCord(8, 3)]: true,
      [utils.asGridCord(9, 4)]: true,
      [utils.asGridCord(8, 5)]: true,
      [utils.asGridCord(7, 5)]: true,
      [utils.asGridCord(6, 6)]: true,
      [utils.asGridCord(5, 6)]: true,
      [utils.asGridCord(4, 7)]: true,
      [utils.asGridCord(3, 7)]: true,
      [utils.asGridCord(3, 8)]: true,
      [utils.asGridCord(2, 7)]: true,
      [utils.asGridCord(1, 7)]: true,
      [utils.asGridCord(0, 6)]: true,
      [utils.asGridCord(0, 5)]: true,
      [utils.asGridCord(1, 4)]: true,
      [utils.asGridCord(2, 4)]: true,
      [utils.asGridCord(0, 3)]: true,
    },
  };
})();