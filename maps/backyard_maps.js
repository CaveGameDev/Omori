// backyard_maps.js
// Contains BACKYARD1, BACKYARD1_A, BACKYARD1_B, BACKYARD1_C, TREEHOUSE, treehouse, MAP393

(function() {
  window.MapsConfig = window.MapsConfig || {};

  window.MapsConfig.BACKYARD1 = {
    lowerSrc: "./backyard/map391.png",
    upperSrc: "",
    doorsSrc: "",
    resetDoorsOnRestore: true,
    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(14),
        y: utils.withGrid(43),
        src: "./sprites/chars/sunny.png",
        direction: "up",
        offsetY: -6,
      }),

      DoorTree1: new Doors({
        x: utils.withGrid(13),
        y: utils.withGrid(11),
        src: "./invisdoor.png",
        changeMap: "MAP393",
        invisible: true
      }),

      DoorTree2: new Doors({
        x: utils.withGrid(13),
        y: utils.withGrid(12),
        src: "./invisdoor.png",
        changeMap: "MAP393",
        invisible: true
      }),

      DoorExitToHouse: new Doors({
        x: utils.withGrid(14),
        y: utils.withGrid(43),
        src: "./invisdoor.png",
        changeMap: "HouseHall",
        invisible: true
      }),

      DoorBackToMain: new Doors({
        x: utils.withGrid(12),
        y: utils.withGrid(16),
        src: "./invisdoor.png",
        changeMap: "BACKYARD1_A",
        invisible: false
      }),
    },

    triggers: {
      [utils.asGridCord(12,16)]: ['onPressTrigger', 'BACKYARD1_A', 'changeMap', 'door'],
      [utils.asGridCord(14, 24)]: ['onStepTrigger', 'BACKYARD1_A', 'noSFX'],
      [utils.asGridCord(15, 24)]: ['onStepTrigger', 'BACKYARD1_A', 'noSFX'],
      [utils.asGridCord(1, 6)]: ['onStepTrigger', 'HouseHall', 'noSFX'],
      [utils.asGridCord(13, 11)]: ['onStepTrigger', 'MAP393', 'noSFX'],
      [utils.asGridCord(13, 12)]: ['onStepTrigger', 'MAP393', 'noSFX'],
      [utils.asGridCord(14, 43)]: ['onStepTrigger', 'HouseHall', 'noSFX'],
    },

    walls: {
      [utils.asGridCord(13,16)]: true,
      [utils.asGridCord(14,16)]: true,
      [utils.asGridCord(15,15)]: true,
      [utils.asGridCord(15,14)]: true,
      [utils.asGridCord(15,13)]: true,
      [utils.asGridCord(16,13)]: true,
      [utils.asGridCord(17,13)]: true,
      [utils.asGridCord(18,12)]: true,
      [utils.asGridCord(18,11)]: true,
      [utils.asGridCord(17,11)]: true,
      [utils.asGridCord(18,10)]: true,
      [utils.asGridCord(17,10)]: true,
      [utils.asGridCord(16,10)]: true,
      [utils.asGridCord(15,10)]: true,
      [utils.asGridCord(14,10)]: true,
      [utils.asGridCord(12,10)]: true,
      [utils.asGridCord(12,11)]: true,
      [utils.asGridCord(11,10)]: true,
      [utils.asGridCord(10,10)]: true,
      [utils.asGridCord(9,10)]: true,
      [utils.asGridCord(9,11)]: true,
      [utils.asGridCord(10,11)]: true,
      [utils.asGridCord(10,12)]: true,
      [utils.asGridCord(9,12)]: true,
      [utils.asGridCord(9,13)]: true,
      [utils.asGridCord(8,13)]: true,
      [utils.asGridCord(8,14)]: true,
      [utils.asGridCord(8,15)]: true,
      [utils.asGridCord(9,15)]: true,
      [utils.asGridCord(10,15)]: true,
      [utils.asGridCord(10,16)]: true,
      [utils.asGridCord(11,16)]: true,
      [utils.asGridCord(9,23)]: true,
      [utils.asGridCord(10,23)]: true,
      [utils.asGridCord(11,23)]: true,
      [utils.asGridCord(12,23)]: true,
      [utils.asGridCord(13,23)]: true,
      [utils.asGridCord(9,24)]: true,
      [utils.asGridCord(10,24)]: true,
      [utils.asGridCord(11,24)]: true,
      [utils.asGridCord(12,24)]: true,
      [utils.asGridCord(13,24)]: true,
      [utils.asGridCord(6,25)]: true,
      [utils.asGridCord(6,26)]: true,
      [utils.asGridCord(6,27)]: true,
      [utils.asGridCord(6,28)]: true,
      [utils.asGridCord(6,29)]: true,
      [utils.asGridCord(6,30)]: true,
      [utils.asGridCord(6,31)]: true,
      [utils.asGridCord(6,32)]: true,
      [utils.asGridCord(6,33)]: true,
      [utils.asGridCord(6,34)]: true,
      [utils.asGridCord(6,35)]: true,
      [utils.asGridCord(7,35)]: true,
      [utils.asGridCord(8,35)]: true,
      [utils.asGridCord(7,37)]: true,
      [utils.asGridCord(8,37)]: true,
      [utils.asGridCord(9,37)]: true,
      [utils.asGridCord(10,37)]: true,
      [utils.asGridCord(11,38)]: true,
      [utils.asGridCord(12,39)]: true,
      [utils.asGridCord(12,40)]: true,
      [utils.asGridCord(12,41)]: true,
      [utils.asGridCord(12,42)]: true,
      [utils.asGridCord(12,43)]: true,
      [utils.asGridCord(13,43)]: true,
      [utils.asGridCord(15,43)]: true,
      [utils.asGridCord(16,42)]: true,
      [utils.asGridCord(15,42)]: true,
      [utils.asGridCord(16,40)]: true,
      [utils.asGridCord(16,39)]: true,
      [utils.asGridCord(16,38)]: true,
      [utils.asGridCord(17,37)]: true,
      [utils.asGridCord(18,37)]: true,
      [utils.asGridCord(19,37)]: true,
      [utils.asGridCord(20,37)]: true,
      [utils.asGridCord(20,36)]: true,
      [utils.asGridCord(20,35)]: true,
      [utils.asGridCord(19,35)]: true,
      [utils.asGridCord(19,34)]: true,
      [utils.asGridCord(19,33)]: true,
      [utils.asGridCord(19,32)]: true,
      [utils.asGridCord(19,31)]: true,
      [utils.asGridCord(20,30)]: true,
      [utils.asGridCord(20,29)]: true,
      [utils.asGridCord(19,29)]: true,
      [utils.asGridCord(20,28)]: true,
      [utils.asGridCord(19,28)]: true,
      [utils.asGridCord(18,28)]: true,
      [utils.asGridCord(17,26)]: true,
      [utils.asGridCord(18,26)]: true,
      [utils.asGridCord(19,26)]: true,
      [utils.asGridCord(20,26)]: true,
    },
  };

  window.MapsConfig.BACKYARD1_A = {
    lowerSrc: "./backyard/map391.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(13),
        y: utils.withGrid(15),
        src: "./sprites/chars/sunny.png",
        direction: "up",
        offsetY: -6,
      }),

      DoorBackToMain: new Doors({
        x: utils.withGrid(12),
        y: utils.withGrid(16),
        src: "./invisdoor.png",
        changeMap: "BACKYARD1",
        invisible: false
      }),

      DoorTree1: new Doors({
        x: utils.withGrid(13),
        y: utils.withGrid(11),
        src: "./invisdoor.png",
        changeMap: "MAP393",
        invisible: true
      }),

      DoorTree2: new Doors({
        x: utils.withGrid(13),
        y: utils.withGrid(12),
        src: "./invisdoor.png",
        changeMap: "MAP393",
        invisible: true
      }),
    },

    triggers: {
      [utils.asGridCord(12, 16)]: ['onPressTrigger', 'BACKYARD1', 'changeMap', 'door'],
      [utils.asGridCord(13, 11)]: ['onStepTrigger', 'MAP393', 'noSFX'],
      [utils.asGridCord(13, 12)]: ['onStepTrigger', 'MAP393', 'noSFX'],
    },

    walls: {},
  };

  window.MapsConfig.BACKYARD1_B = {
    lowerSrc: "./backyard/map391.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(13),
        y: utils.withGrid(13),
        src: "./sprites/chars/sunny.png",
        direction: "up",
        offsetY: -6,
      }),
    },

    triggers: {},

    walls: {},
  };

  window.MapsConfig.BACKYARD1_C = {
    lowerSrc: "./backyard/map391.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(14),
        y: utils.withGrid(25),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),
    },

    triggers: {},

    walls: {},
  };

  window.MapsConfig.TREEHOUSE = {
    lowerSrc: "./backyard/treehouse.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(5),
        y: utils.withGrid(5),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),
    },

    triggers: {
      [utils.asGridCord(8, 7)]: ['onStepTrigger', 'BACKYARD1_B', 'noSFX'],
    },

    walls: {},
  };

  window.MapsConfig.treehouse = window.MapsConfig.TREEHOUSE; // alias

  window.MapsConfig.MAP393 = {
    lowerSrc: "./backyard/map393.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(8),
        y: utils.withGrid(8),
        src: "./sprites/chars/sunny.png",
        direction: "up",
        offsetY: -6,
      }),

      DoorExit1: new Doors({
        x: utils.withGrid(8),
        y: utils.withGrid(7),
        src: "./invisdoor.png",
        changeMap: "BACKYARD1_B",
        invisible: true
      }),

      DoorExit2: new Doors({
        x: utils.withGrid(8),
        y: utils.withGrid(8),
        src: "./invisdoor.png",
        changeMap: "BACKYARD1_B",
        invisible: true
      }),
    },

    triggers: {
      [utils.asGridCord(12,16)]: ['onPressTrigger', 'BACKYARD1_A', 'changeMap', 'door'],
      [utils.asGridCord(8,7)]: ['onStepTrigger', 'BACKYARD1_B', 'noSFX'],
      [utils.asGridCord(8,8)]: ['onStepTrigger', 'BACKYARD1_B', 'noSFX'],
      [utils.asGridCord(13,11)]: ['onPressTrigger', 'info', "Old Tv"],
      [utils.asGridCord(11,10)]: ['onPressTrigger', 'info', "Old cards"],
    },

    walls: {
      [utils.asGridCord(6,8)]: true,
      [utils.asGridCord(6,9)]: true,
      [utils.asGridCord(6,10)]: true,
      [utils.asGridCord(6,11)]: true,
      [utils.asGridCord(6,12)]: true,
      [utils.asGridCord(6,13)]: true,
      [utils.asGridCord(15,13)]: true,
      [utils.asGridCord(15,12)]: true,
      [utils.asGridCord(15,11)]: true,
      [utils.asGridCord(15,10)]: true,
      [utils.asGridCord(15,9)]: true,
      [utils.asGridCord(15,8)]: true,
      [utils.asGridCord(7,14)]: true,
      [utils.asGridCord(8,14)]: true,
      [utils.asGridCord(9,14)]: true,
      [utils.asGridCord(10,14)]: true,
      [utils.asGridCord(11,14)]: true,
      [utils.asGridCord(12,14)]: true,
      [utils.asGridCord(13,14)]: true,
      [utils.asGridCord(14,14)]: true,
      [utils.asGridCord(14,7)]: true,
      [utils.asGridCord(13,7)]: true,
      [utils.asGridCord(12,7)]: true,
      [utils.asGridCord(11,7)]: true,
      [utils.asGridCord(10,7)]: true,
      [utils.asGridCord(9,7)]: true,
      [utils.asGridCord(8,11)]: true,
      [utils.asGridCord(9,11)]: true,
      [utils.asGridCord(9,10)]: true,
      [utils.asGridCord(8,10)]: true,
      [utils.asGridCord(13,11)]: true,
      [utils.asGridCord(7,7)]: true,
      [utils.asGridCord(5,15)]: true,
      [utils.asGridCord(6,15)]: true,
      [utils.asGridCord(7,15)]: true,
      [utils.asGridCord(8,15)]: true,
      [utils.asGridCord(9,15)]: true,
      [utils.asGridCord(10,15)]: true,
      [utils.asGridCord(11,15)]: true,
    },
  };
})();