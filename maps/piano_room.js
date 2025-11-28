// piano_room.js - PianoRoom map
(function() {
  window.MapsConfig = window.MapsConfig || {};

  window.MapsConfig.PianoRoom = {
    lowerSrc: "./sprites/places/pianoroom.png",
    upperSrc: "./sprites/places/pianoroom-layout.png",
    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(4),
        y: utils.withGrid(13),
        src: "./sprites/chars/sunny.png",
        direction: "up",
        offsetY: -6,
      }),
    },

    triggers: {
      [utils.asGridCord(4, 13)]: ['onStepTrigger', 'HouseStairs', 'noSFX'],
      [utils.asGridCord(0, 5)]: ['onPressTrigger', 'info', window.textConfig.eshelf],
      [utils.asGridCord(1, 5)]: ['onPressTrigger', 'info', window.textConfig.watches],
      [utils.asGridCord(6, 6)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(7, 7)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(7, 12)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(0, 12)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(1, 12)]: ['onPressTrigger', 'info', window.textConfig.boxes],
      [utils.asGridCord(3, 8)]: ['onPressTrigger', 'info', window.textConfig.piano],
      [utils.asGridCord(4, 8)]: ['onPressTrigger', 'info', window.textConfig.piano],
      [utils.asGridCord(3, 9)]: ['onPressTrigger', 'info', window.textConfig.piano],
      [utils.asGridCord(4, 9)]: ['onPressTrigger', 'info', window.textConfig.piano],
    },

    walls: {
      [utils.asGridCord(0, 5)]: true,
      [utils.asGridCord(1, 5)]: true,
      [utils.asGridCord(2, 5)]: true,
      [utils.asGridCord(3, 5)]: true,
      [utils.asGridCord(4, 5)]: true,
      [utils.asGridCord(5, 5)]: true,
      [utils.asGridCord(6, 6)]: true,
      [utils.asGridCord(7, 7)]: true,
      [utils.asGridCord(8, 8)]: true,
      [utils.asGridCord(8, 9)]: true,
      [utils.asGridCord(8, 10)]: true,
      [utils.asGridCord(8, 11)]: true,
      [utils.asGridCord(7, 12)]: true,
      [utils.asGridCord(6, 13)]: true,
      [utils.asGridCord(5, 13)]: true,
      [utils.asGridCord(4, 14)]: true,
      [utils.asGridCord(3, 13)]: true,
      [utils.asGridCord(2, 13)]: true,
      [utils.asGridCord(1, 12)]: true,
      [utils.asGridCord(0, 12)]: true,
      [utils.asGridCord(-1, 11)]: true,
      [utils.asGridCord(-1, 10)]: true,
      [utils.asGridCord(-1, 9)]: true,
      [utils.asGridCord(-1, 8)]: true,
      [utils.asGridCord(-1, 7)]: true,
      [utils.asGridCord(-1, 6)]: true,
      [utils.asGridCord(3, 8)]: true,
      [utils.asGridCord(4, 8)]: true,
      [utils.asGridCord(3, 9)]: true,
      [utils.asGridCord(4, 9)]: true,
    },
  };
})();