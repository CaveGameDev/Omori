// house_kitchen.js - HouseKitchen map
(function() {
  window.MapsConfig = window.MapsConfig || {};

  window.MapsConfig.HouseKitchen = {
    lowerSrc: "./sprites/places/housekitchen.png",
    upperSrc: "./sprites/places/housekitchen-layout.png",
    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(8),
        y: utils.withGrid(4),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),
    },

    triggers: {
      [utils.asGridCord(8, 4)]: ['onStepTrigger', 'HouseHall', 'noSFX'],
      [utils.asGridCord(1, 2)]: ['onPressTrigger', 'info', window.textConfig.microwave],
      [utils.asGridCord(2, 2)]: ['onPressTrigger', 'info', window.textConfig.sink],
      [utils.asGridCord(3, 2)]: ['onPressTrigger', 'info', window.textConfig.pans],
      [utils.asGridCord(6, 2)]: ['onPressTrigger', 'info', window.textConfig.fridge],
      [utils.asGridCord(0, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(5, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(6, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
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