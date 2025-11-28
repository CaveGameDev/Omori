// world_maps.js
// Contains STREET, CROSSROADS, Basil_Street, Basil_House, Room1, Room2

(function() {
  window.MapsConfig = window.MapsConfig || {};

  window.MapsConfig.STREET = {
    lowerSrc: "./faraway/map13.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(10),
        y: utils.withGrid(11),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),

      DoorExitToHouse: new Doors({
        x: utils.withGrid(4),
        y: utils.withGrid(3),
        src: "./invisdoor.png",
        changeMap: "HouseHall",
        invisible: true
      }),

      DoorToHouseOnStep: new Doors({
        x: utils.withGrid(10),
        y: utils.withGrid(11),
        src: "./invisdoor.png",
        changeMap: "HouseHall",
        invisible: true
      }),

      DoorToCrossroads: new Doors({
        x: utils.withGrid(69),
        y: utils.withGrid(16),
        src: "./invisdoor.png",
        changeMap: "CROSSROADS",
        invisible: true
      }),
    },

    triggers: {
      [utils.asGridCord(4, 3)]: ['onStepTrigger', 'HouseHall', 'noSFX'],
      [utils.asGridCord(10, 11)]: ['onStepTrigger', 'HouseHall', 'noSFX'],
      [utils.asGridCord(16,17)]: ['onPressTrigger', 'info', "This house has been sold"],
      [utils.asGridCord(69,16)]: ['onStepTrigger', 'CROSSROADS', 'noSFX'],
    },

    walls: {
      [utils.asGridCord(10,10)]: true,
      [utils.asGridCord(14,10)]: true,
      [utils.asGridCord(13,10)]: true,
      [utils.asGridCord(12,10)]: true,
      [utils.asGridCord(11,10)]: true,
      [utils.asGridCord(8,12)]: true,
      [utils.asGridCord(7,12)]: true,
      [utils.asGridCord(6,12)]: true,
      [utils.asGridCord(4,8)]: true,
      [utils.asGridCord(4,9)]: true,
      [utils.asGridCord(4,10)]: true,
      [utils.asGridCord(4,11)]: true,
      [utils.asGridCord(4,12)]: true,
      [utils.asGridCord(4,13)]: true,
      [utils.asGridCord(4,14)]: true,
      // long horizontal span at y=18
      // (list kept as in original)
      [utils.asGridCord(1,18)]: true,[utils.asGridCord(2,18)]: true,[utils.asGridCord(3,18)]: true,[utils.asGridCord(4,18)]: true,
      [utils.asGridCord(5,18)]: true,[utils.asGridCord(6,18)]: true,[utils.asGridCord(7,18)]: true,[utils.asGridCord(8,18)]: true,
      [utils.asGridCord(9,18)]: true,[utils.asGridCord(10,18)]: true,[utils.asGridCord(11,18)]: true,[utils.asGridCord(12,18)]: true,
      [utils.asGridCord(13,18)]: true,[utils.asGridCord(14,18)]: true,[utils.asGridCord(15,18)]: true,[utils.asGridCord(16,18)]: true,
      [utils.asGridCord(17,18)]: true,[utils.asGridCord(18,18)]: true,[utils.asGridCord(19,18)]: true,[utils.asGridCord(20,18)]: true,
      [utils.asGridCord(21,18)]: true,[utils.asGridCord(22,18)]: true,[utils.asGridCord(23,18)]: true,[utils.asGridCord(24,18)]: true,
      [utils.asGridCord(25,18)]: true,[utils.asGridCord(26,18)]: true,[utils.asGridCord(27,18)]: true,[utils.asGridCord(28,18)]: true,
      [utils.asGridCord(29,18)]: true,[utils.asGridCord(30,18)]: true,[utils.asGridCord(31,18)]: true,[utils.asGridCord(32,18)]: true,
      [utils.asGridCord(33,18)]: true,[utils.asGridCord(34,18)]: true,[utils.asGridCord(35,18)]: true,[utils.asGridCord(36,18)]: true,
      [utils.asGridCord(37,18)]: true,[utils.asGridCord(38,18)]: true,[utils.asGridCord(39,18)]: true,[utils.asGridCord(40,18)]: true,
      [utils.asGridCord(41,18)]: true,[utils.asGridCord(42,18)]: true,[utils.asGridCord(43,18)]: true,[utils.asGridCord(44,18)]: true,
      [utils.asGridCord(45,18)]: true,[utils.asGridCord(46,18)]: true,[utils.asGridCord(47,18)]: true,[utils.asGridCord(48,18)]: true,
      [utils.asGridCord(49,18)]: true,[utils.asGridCord(50,18)]: true,[utils.asGridCord(51,18)]: true,[utils.asGridCord(52,18)]: true,
      [utils.asGridCord(53,18)]: true,[utils.asGridCord(54,18)]: true,[utils.asGridCord(55,18)]: true,[utils.asGridCord(56,18)]: true,
      [utils.asGridCord(57,18)]: true,[utils.asGridCord(58,18)]: true,[utils.asGridCord(59,18)]: true,[utils.asGridCord(60,18)]: true,
      [utils.asGridCord(61,18)]: true,[utils.asGridCord(62,18)]: true,[utils.asGridCord(63,18)]: true,[utils.asGridCord(64,18)]: true,
      [utils.asGridCord(65,18)]: true,[utils.asGridCord(66,18)]: true,[utils.asGridCord(67,18)]: true,[utils.asGridCord(68,18)]: true,
      [utils.asGridCord(69,18)]: true,
      // additional walls preserved from original (samples)
      [utils.asGridCord(67,15)]: true,
      [utils.asGridCord(68,15)]: true,
      [utils.asGridCord(69,15)]: true,
      [utils.asGridCord(57,15)]: true,[utils.asGridCord(58,15)]: true,[utils.asGridCord(59,15)]: true,[utils.asGridCord(60,15)]: true,
      [utils.asGridCord(61,15)]: true,[utils.asGridCord(62,15)]: true,[utils.asGridCord(63,15)]: true,
      [utils.asGridCord(56,15)]: true,[utils.asGridCord(55,15)]: true,[utils.asGridCord(54,15)]: true,[utils.asGridCord(53,15)]: true,
      [utils.asGridCord(52,15)]: true,[utils.asGridCord(51,15)]: true,[utils.asGridCord(47,15)]: true,[utils.asGridCord(46,15)]: true,
      [utils.asGridCord(45,15)]: true,[utils.asGridCord(44,15)]: true,[utils.asGridCord(43,15)]: true,[utils.asGridCord(42,15)]: true,
      [utils.asGridCord(41,15)]: true,[utils.asGridCord(40,15)]: true,[utils.asGridCord(39,15)]: true,[utils.asGridCord(38,15)]: true,
      [utils.asGridCord(37,15)]: true,[utils.asGridCord(36,15)]: true,[utils.asGridCord(35,15)]: true,[utils.asGridCord(34,15)]: true,
      [utils.asGridCord(33,15)]: true,[utils.asGridCord(29,15)]: true,[utils.asGridCord(28,15)]: true,[utils.asGridCord(27,15)]: true,
      [utils.asGridCord(26,15)]: true,[utils.asGridCord(25,15)]: true,[utils.asGridCord(24,15)]: true,[utils.asGridCord(23,15)]: true,
      [utils.asGridCord(22,15)]: true,[utils.asGridCord(21,15)]: true,[utils.asGridCord(20,15)]: true,[utils.asGridCord(19,15)]: true,
      [utils.asGridCord(18,15)]: true,[utils.asGridCord(17,15)]: true,[utils.asGridCord(16,15)]: true,[utils.asGridCord(15,15)]: true,
      [utils.asGridCord(15,17)]: true,[utils.asGridCord(5,15)]: true,[utils.asGridCord(6,15)]: true,[utils.asGridCord(7,15)]: true,
      [utils.asGridCord(8,15)]: true,[utils.asGridCord(9,15)]: true,[utils.asGridCord(10,15)]: true,[utils.asGridCord(11,15)]: true,
      [utils.asGridCord(66,10)]: true,[utils.asGridCord(65,10)]: true,[utils.asGridCord(64,10)]: true,[utils.asGridCord(63,10)]: true,
      [utils.asGridCord(62,10)]: true,[utils.asGridCord(61,10)]: true,[utils.asGridCord(61,11)]: true,[utils.asGridCord(61,12)]: true,
      [utils.asGridCord(60,12)]: true,[utils.asGridCord(59,12)]: true,[utils.asGridCord(58,12)]: true,
      [utils.asGridCord(41,13)]: true,[utils.asGridCord(42,13)]: true,[utils.asGridCord(43,13)]: true,[utils.asGridCord(44,13)]: true,
      [utils.asGridCord(45,13)]: true,[utils.asGridCord(46,13)]: true,[utils.asGridCord(47,13)]: true,[utils.asGridCord(48,13)]: true,
      [utils.asGridCord(49,13)]: true,[utils.asGridCord(50,13)]: true,[utils.asGridCord(51,13)]: true,
      [utils.asGridCord(67,10)]: true,[utils.asGridCord(67,11)]: true,[utils.asGridCord(67,12)]: true,
      [utils.asGridCord(41,11)]: true,[utils.asGridCord(41,12)]: true,
      [utils.asGridCord(34,10)]: true,[utils.asGridCord(34,11)]: true,
      [utils.asGridCord(23,10)]: true,[utils.asGridCord(23,11)]: true,[utils.asGridCord(23,12)]: true,
      [utils.asGridCord(6,6)]: true,[utils.asGridCord(6,7)]: true,[utils.asGridCord(6,8)]: true,[utils.asGridCord(6,9)]: true,
      [utils.asGridCord(6,10)]: true,[utils.asGridCord(6,11)]: true,
    },
  };

  window.MapsConfig.CROSSROADS = {
    lowerSrc: "./crossroads.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(1),
        y: utils.withGrid(16),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),

      DoorBackToStreet: new Doors({
        x: utils.withGrid(66),
        y: utils.withGrid(16),
        src: "./invisdoor.png",
        changeMap: "STREET",
        invisible: true
      }),

      DoorBackToStreet0: new Doors({
        x: utils.withGrid(0),
        y: utils.withGrid(16),
        src: "./invisdoor.png",
        changeMap: "STREET",
        invisible: true
      }),

      DoorToBasil: new Doors({
        x: utils.withGrid(20),
        y: utils.withGrid(43),
        src: "./invisdoor.png",
        changeMap: "Basil_Street",
        invisible: true
      }),
    },

    triggers: {
      [utils.asGridCord(66,16)]: ['onStepTrigger', 'STREET', 'noSFX'],
      [utils.asGridCord(0,16)]: ['onStepTrigger', 'STREET', 'noSFX'],
      [utils.asGridCord(20,43)]: ['onStepTrigger', 'Basil_Street', 'noSFX'],
    },

    walls: {
      // vertical line at x = -1, from y = -1 .. 50
      [utils.asGridCord(-1, -1)]: true, [utils.asGridCord(-1, 0)]: true, [utils.asGridCord(-1, 1)]: true, [utils.asGridCord(-1, 2)]: true,
      [utils.asGridCord(-1, 3)]: true, [utils.asGridCord(-1, 4)]: true, [utils.asGridCord(-1, 5)]: true, [utils.asGridCord(-1, 6)]: true,
      [utils.asGridCord(-1, 7)]: true, [utils.asGridCord(-1, 8)]: true, [utils.asGridCord(-1, 9)]: true, [utils.asGridCord(-1, 10)]: true,
      [utils.asGridCord(-1, 11)]: true, [utils.asGridCord(-1, 12)]: true, [utils.asGridCord(-1, 13)]: true, [utils.asGridCord(-1, 14)]: true,
      [utils.asGridCord(-1, 15)]: true, [utils.asGridCord(-1, 16)]: true, [utils.asGridCord(-1, 17)]: true, [utils.asGridCord(-1, 18)]: true,
      [utils.asGridCord(-1, 19)]: true, [utils.asGridCord(-1, 20)]: true, [utils.asGridCord(-1, 21)]: true, [utils.asGridCord(-1, 22)]: true,
      [utils.asGridCord(-1, 23)]: true, [utils.asGridCord(-1, 24)]: true, [utils.asGridCord(-1, 25)]: true, [utils.asGridCord(-1, 26)]: true,
      [utils.asGridCord(-1, 27)]: true, [utils.asGridCord(-1, 28)]: true, [utils.asGridCord(-1, 29)]: true, [utils.asGridCord(-1, 30)]: true,
      [utils.asGridCord(-1, 31)]: true, [utils.asGridCord(-1, 32)]: true, [utils.asGridCord(-1, 33)]: true, [utils.asGridCord(-1, 34)]: true,
      [utils.asGridCord(-1, 35)]: true, [utils.asGridCord(-1, 36)]: true, [utils.asGridCord(-1, 37)]: true, [utils.asGridCord(-1, 38)]: true,
      [utils.asGridCord(-1, 39)]: true, [utils.asGridCord(-1, 40)]: true, [utils.asGridCord(-1, 41)]: true, [utils.asGridCord(-1, 42)]: true,
      [utils.asGridCord(-1, 43)]: true, [utils.asGridCord(-1, 44)]: true, [utils.asGridCord(-1, 45)]: true, [utils.asGridCord(-1, 46)]: true,
      [utils.asGridCord(-1, 47)]: true, [utils.asGridCord(-1, 48)]: true, [utils.asGridCord(-1, 49)]: true, [utils.asGridCord(-1, 50)]: true,

      // horizontal line at y = 1 from x = -1 .. 21
      [utils.asGridCord(-1, 1)]: true, [utils.asGridCord(0, 1)]: true, [utils.asGridCord(1, 1)]: true, [utils.asGridCord(2, 1)]: true,
      [utils.asGridCord(3, 1)]: true, [utils.asGridCord(4, 1)]: true, [utils.asGridCord(5, 1)]: true, [utils.asGridCord(6, 1)]: true,
      [utils.asGridCord(7, 1)]: true, [utils.asGridCord(8, 1)]: true, [utils.asGridCord(9, 1)]: true, [utils.asGridCord(10, 1)]: true,
      [utils.asGridCord(11, 1)]: true, [utils.asGridCord(12, 1)]: true, [utils.asGridCord(13, 1)]: true, [utils.asGridCord(14, 1)]: true,
      [utils.asGridCord(15, 1)]: true, [utils.asGridCord(16, 1)]: true, [utils.asGridCord(17, 1)]: true, [utils.asGridCord(18, 1)]: true,
      [utils.asGridCord(19, 1)]: true, [utils.asGridCord(20, 1)]: true, [utils.asGridCord(21, 1)]: true,

      // two-column vertical block spanning x = 21..22, y = -1 .. 52
      // x = 21
      [utils.asGridCord(21, -1)]: true, [utils.asGridCord(21, 0)]: true, [utils.asGridCord(21, 1)]: true, [utils.asGridCord(21, 2)]: true,
      [utils.asGridCord(21, 3)]: true, [utils.asGridCord(21, 4)]: true, [utils.asGridCord(21, 5)]: true, [utils.asGridCord(21, 6)]: true,
      [utils.asGridCord(21, 7)]: true, [utils.asGridCord(21, 8)]: true, [utils.asGridCord(21, 9)]: true, [utils.asGridCord(21, 10)]: true,
      [utils.asGridCord(21, 11)]: true, [utils.asGridCord(21, 12)]: true, [utils.asGridCord(21, 13)]: true, [utils.asGridCord(21, 14)]: true,
      [utils.asGridCord(21, 15)]: true, [utils.asGridCord(21, 16)]: true, [utils.asGridCord(21, 17)]: true, [utils.asGridCord(21, 18)]: true,
      [utils.asGridCord(21, 19)]: true, [utils.asGridCord(21, 20)]: true, [utils.asGridCord(21, 21)]: true, [utils.asGridCord(21, 22)]: true,
      [utils.asGridCord(21, 23)]: true, [utils.asGridCord(21, 24)]: true, [utils.asGridCord(21, 25)]: true, [utils.asGridCord(21, 26)]: true,
      [utils.asGridCord(21, 27)]: true, [utils.asGridCord(21, 28)]: true, [utils.asGridCord(21, 29)]: true, [utils.asGridCord(21, 30)]: true,
      [utils.asGridCord(21, 31)]: true, [utils.asGridCord(21, 32)]: true, [utils.asGridCord(21, 33)]: true, [utils.asGridCord(21, 34)]: true,
      [utils.asGridCord(21, 35)]: true, [utils.asGridCord(21, 36)]: true, [utils.asGridCord(21, 37)]: true, [utils.asGridCord(21, 38)]: true,
      [utils.asGridCord(21, 39)]: true, [utils.asGridCord(21, 40)]: true, [utils.asGridCord(21, 41)]: true, [utils.asGridCord(21, 42)]: true,
      [utils.asGridCord(21, 43)]: true, [utils.asGridCord(21, 44)]: true, [utils.asGridCord(21, 45)]: true, [utils.asGridCord(21, 46)]: true,
      [utils.asGridCord(21, 47)]: true, [utils.asGridCord(21, 48)]: true, [utils.asGridCord(21, 49)]: true, [utils.asGridCord(21, 50)]: true,
      [utils.asGridCord(21, 51)]: true, [utils.asGridCord(21, 52)]: true,
      // x = 22
      [utils.asGridCord(22, -1)]: true, [utils.asGridCord(22, 0)]: true, [utils.asGridCord(22, 1)]: true, [utils.asGridCord(22, 2)]: true,
      [utils.asGridCord(22, 3)]: true, [utils.asGridCord(22, 4)]: true, [utils.asGridCord(22, 5)]: true, [utils.asGridCord(22, 6)]: true,
      [utils.asGridCord(22, 7)]: true, [utils.asGridCord(22, 8)]: true, [utils.asGridCord(22, 9)]: true, [utils.asGridCord(22, 10)]: true,
      [utils.asGridCord(22, 11)]: true, [utils.asGridCord(22, 12)]: true, [utils.asGridCord(22, 13)]: true, [utils.asGridCord(22, 14)]: true,
      [utils.asGridCord(22, 15)]: true, [utils.asGridCord(22, 16)]: true, [utils.asGridCord(22, 17)]: true, [utils.asGridCord(22, 18)]: true,
      [utils.asGridCord(22, 19)]: true, [utils.asGridCord(22, 20)]: true, [utils.asGridCord(22, 21)]: true, [utils.asGridCord(22, 22)]: true,
      [utils.asGridCord(22, 23)]: true, [utils.asGridCord(22, 24)]: true, [utils.asGridCord(22, 25)]: true, [utils.asGridCord(22, 26)]: true,
      [utils.asGridCord(22, 27)]: true, [utils.asGridCord(22, 28)]: true, [utils.asGridCord(22, 29)]: true, [utils.asGridCord(22, 30)]: true,
      [utils.asGridCord(22, 31)]: true, [utils.asGridCord(22, 32)]: true, [utils.asGridCord(22, 33)]: true, [utils.asGridCord(22, 34)]: true,
      [utils.asGridCord(22, 35)]: true, [utils.asGridCord(22, 36)]: true, [utils.asGridCord(22, 37)]: true, [utils.asGridCord(22, 38)]: true,
      [utils.asGridCord(22, 39)]: true, [utils.asGridCord(22, 40)]: true, [utils.asGridCord(22, 41)]: true, [utils.asGridCord(22, 42)]: true,
      [utils.asGridCord(22, 43)]: true, [utils.asGridCord(22, 44)]: true, [utils.asGridCord(22, 45)]: true, [utils.asGridCord(22, 46)]: true,
      [utils.asGridCord(22, 47)]: true, [utils.asGridCord(22, 48)]: true, [utils.asGridCord(22, 49)]: true, [utils.asGridCord(22, 50)]: true,
      [utils.asGridCord(22, 51)]: true, [utils.asGridCord(22, 52)]: true,

      // horizontal line at y = 45 from x = 0 .. 20
      [utils.asGridCord(0,45)]: true, [utils.asGridCord(1,45)]: true, [utils.asGridCord(2,45)]: true, [utils.asGridCord(3,45)]: true,
      [utils.asGridCord(4,45)]: true, [utils.asGridCord(5,45)]: true, [utils.asGridCord(6,45)]: true, [utils.asGridCord(7,45)]: true,
      [utils.asGridCord(8,45)]: true, [utils.asGridCord(9,45)]: true, [utils.asGridCord(10,45)]: true, [utils.asGridCord(11,45)]: true,
      [utils.asGridCord(12,45)]: true, [utils.asGridCord(13,45)]: true, [utils.asGridCord(14,45)]: true, [utils.asGridCord(15,45)]: true,
      [utils.asGridCord(16,45)]: true, [utils.asGridCord(17,45)]: true, [utils.asGridCord(18,45)]: true, [utils.asGridCord(19,45)]: true,
      [utils.asGridCord(20,45)]: true,

      // vertical line at x = 4 from y = 0 .. 15
      [utils.asGridCord(4,0)]: true, [utils.asGridCord(4,1)]: true, [utils.asGridCord(4,2)]: true, [utils.asGridCord(4,3)]: true,
      [utils.asGridCord(4,4)]: true, [utils.asGridCord(4,5)]: true, [utils.asGridCord(4,6)]: true, [utils.asGridCord(4,7)]: true,
      [utils.asGridCord(4,8)]: true, [utils.asGridCord(4,9)]: true, [utils.asGridCord(4,10)]: true, [utils.asGridCord(4,11)]: true,
      [utils.asGridCord(4,12)]: true, [utils.asGridCord(4,13)]: true, [utils.asGridCord(4,14)]: true, [utils.asGridCord(4,15)]: true,

      // horizontal line from x = 0 .. 4 at y = 15
      [utils.asGridCord(0,15)]: true, [utils.asGridCord(1,15)]: true, [utils.asGridCord(2,15)]: true, [utils.asGridCord(3,15)]: true,
      [utils.asGridCord(4,15)]: true,

      // horizontal line from x = 0 .. 4 at y = 25
      [utils.asGridCord(0,25)]: true, [utils.asGridCord(1,25)]: true, [utils.asGridCord(2,25)]: true, [utils.asGridCord(3,25)]: true,
      [utils.asGridCord(4,25)]: true,

      // vertical line at x = 4 from y = 25 .. 39
      [utils.asGridCord(4,25)]: true, [utils.asGridCord(4,26)]: true, [utils.asGridCord(4,27)]: true, [utils.asGridCord(4,28)]: true,
      [utils.asGridCord(4,29)]: true, [utils.asGridCord(4,30)]: true, [utils.asGridCord(4,31)]: true, [utils.asGridCord(4,32)]: true,
      [utils.asGridCord(4,33)]: true, [utils.asGridCord(4,34)]: true, [utils.asGridCord(4,35)]: true, [utils.asGridCord(4,36)]: true,
      [utils.asGridCord(4,37)]: true, [utils.asGridCord(4,38)]: true, [utils.asGridCord(4,39)]: true,

      // single-block collisions
      [utils.asGridCord(3,39)]: true,
      [utils.asGridCord(3,40)]: true,
      [utils.asGridCord(2,40)]: true,
      [utils.asGridCord(1,40)]: true,
      [utils.asGridCord(0,40)]: true,
      [utils.asGridCord(1,41)]: true,
      [utils.asGridCord(0,41)]: true,
    },
  };

  window.MapsConfig.Basil_Street = {
    lowerSrc: "./map45.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(1),
        y: utils.withGrid(13),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),

      DoorBackToCrossroads: new Doors({
        x: utils.withGrid(0),
        y: utils.withGrid(13),
        src: "./invisdoor.png",
        changeMap: "CROSSROADS",
        invisible: true
      }),
    },

    triggers: {
      [utils.asGridCord(0,42)]: ['onStepTrigger', 'CROSSROADS', 'noSFX'],
      [utils.asGridCord(0,13)]: ['onStepTrigger', 'CROSSROADS', 'noSFX'],
      [utils.asGridCord(11,10)]: ['onStepTrigger', 'Basil_House', 'noSFX'],
    },

    walls: {},
  };

  window.MapsConfig.Basil_House = {
    lowerSrc: "./map46.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(49),
        y: utils.withGrid(26),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),

      DoorBackToBasilStreet: new Doors({
        x: utils.withGrid(49),
        y: utils.withGrid(27),
        src: "./invisdoor.png",
        changeMap: "Basil_Street",
        invisible: true
      }),

      DoorToRoom1: new Doors({
        x: utils.withGrid(48),
        y: utils.withGrid(20),
        src: "./invisdoor.png",
        changeMap: "Room1",
        invisible: true
      }),

      DoorInteractToRoom2: new Doors({
        x: utils.withGrid(25),
        y: utils.withGrid(25),
        src: "./invisdoor.png",
        changeMap: "Room2",
        invisible: true
      }),
    },

    triggers: {
      // changed 25,25 from onPress to on-step to act as an on-step door into Room2
      [utils.asGridCord(25,25)]: ['onStepTrigger', 'Room2', 'noSFX'],

      [utils.asGridCord(49,27)]: ['onStepTrigger', 'Basil_Street', 'noSFX'],
      [utils.asGridCord(48,20)]: ['onStepTrigger', 'Room1', 'noSFX'],

      // interactive descriptions requested
      [utils.asGridCord(20,44)]: ['onPressTrigger', 'info', "An old, dusty candle."],
      [utils.asGridCord(19,45)]: ['onPressTrigger', 'info', "A comfortable bed"],

      // interactive collision box (flowers) at 23,49 and 23,48
      [utils.asGridCord(23,49)]: ['onPressTrigger', 'info', "flowers...."],
      [utils.asGridCord(23,48)]: ['onPressTrigger', 'info', "flowers...."],

      // additional plant / bookshelf interactions
      [utils.asGridCord(23,45)]: ['onPressTrigger', 'info', "An ordinary houseplant"],
      [utils.asGridCord(22,45)]: ['onPressTrigger', 'info', "bookshelf"],

      // NEW: stove/sink/pans/fridge/books interactive tiles (y=19)
      [utils.asGridCord(43,19)]: ['onPressTrigger', 'info', "s t o v e"],
      [utils.asGridCord(44,19)]: ['onPressTrigger', 'info', "clean sink"],
      [utils.asGridCord(45,19)]: ['onPressTrigger', 'info', "many pans hang above"],
      [utils.asGridCord(46,19)]: ['onPressTrigger', 'info', "fridge"],
      // single collision tile at 47,19
      [utils.asGridCord(47,19)]: ['onPressTrigger', 'info', ""],

      // bookshelves
      [utils.asGridCord(49,19)]: ['onPressTrigger', 'info', "Many books about Gardening"],
      [utils.asGridCord(54,19)]: ['onPressTrigger', 'info', "...More books about Gardening"],

      // COUCH BOX area (special behavior handled in TriggersInit) - tiles 51..53,20
      [utils.asGridCord(51,20)]: ['onStepTrigger', 'COUCH_BOX', 'noSFX'],
      [utils.asGridCord(52,20)]: ['onStepTrigger', 'COUCH_BOX', 'noSFX'],
      [utils.asGridCord(53,20)]: ['onStepTrigger', 'COUCH_BOX', 'noSFX'],
    },

    walls: {
      // preserve any existing walls (none originally) then add requested lines / tiles
      // wall_left: tile 18,49 to 18,42 (y from 49 down to 42)
      [utils.asGridCord(18,49)]: true,
      [utils.asGridCord(18,48)]: true,
      [utils.asGridCord(18,47)]: true,
      [utils.asGridCord(18,46)]: true,
      [utils.asGridCord(18,45)]: true,
      [utils.asGridCord(18,44)]: true,
      [utils.asGridCord(18,43)]: true,
      [utils.asGridCord(18,42)]: true,

      // wall_top: tile 23,44 to 19,44 (x 23 down to 19)
      [utils.asGridCord(23,44)]: true,
      [utils.asGridCord(22,44)]: true,
      [utils.asGridCord(21,44)]: true,
      [utils.asGridCord(20,44)]: true,
      [utils.asGridCord(19,44)]: true,

      // wall_right: tile 24,44 to 24,49 (y 44..49)
      [utils.asGridCord(24,44)]: true,
      [utils.asGridCord(24,45)]: true,
      [utils.asGridCord(24,46)]: true,
      [utils.asGridCord(24,47)]: true,
      [utils.asGridCord(24,48)]: true,
      [utils.asGridCord(24,49)]: true,

      // wall_bottom2: line 24,50 to 22,50 (x 24..22 at y=50)
      [utils.asGridCord(24,50)]: true,
      [utils.asGridCord(23,50)]: true,
      [utils.asGridCord(22,50)]: true,

      // wall_bottom1: tile 20,49 to 19,49 (x 20..19 at y=49)
      [utils.asGridCord(20,49)]: true,
      [utils.asGridCord(19,49)]: true,

      // ensure other tiles near interactions are blocked so interactable boxes feel like objects
      // (these are small adjacent blocks to provide stable collision around the interactive boxes)
      [utils.asGridCord(23,46)]: true,
      [utils.asGridCord(22,46)]: true,

      // NEW: lower wall1: 48,27 to 43,27 (x 48 down to 43)
      [utils.asGridCord(48,27)]: true,
      [utils.asGridCord(47,27)]: true,
      [utils.asGridCord(46,27)]: true,
      [utils.asGridCord(45,27)]: true,
      [utils.asGridCord(44,27)]: true,
      [utils.asGridCord(43,27)]: true,

      // NEW: left wall.main: 42,26 to 42,20 (y 26 down to 20)
      [utils.asGridCord(42,26)]: true,
      [utils.asGridCord(42,25)]: true,
      [utils.asGridCord(42,24)]: true,
      [utils.asGridCord(42,23)]: true,
      [utils.asGridCord(42,22)]: true,
      [utils.asGridCord(42,21)]: true,
      [utils.asGridCord(42,20)]: true,

      // NEW: interactive tiles representing table/chairs at 45,24->45,25 (table) and 44/46 columns = chairs
      // We also block adjacent tiles to give "object" feel
      [utils.asGridCord(45,24)]: true,
      [utils.asGridCord(45,25)]: true,
      [utils.asGridCord(44,24)]: true,
      [utils.asGridCord(44,25)]: true,
      [utils.asGridCord(46,24)]: true,
      [utils.asGridCord(46,25)]: true,

      // NEW: right wall.main: Tile 55,17 to 55,26 (y 17..26)
      [utils.asGridCord(55,17)]: true,
      [utils.asGridCord(55,18)]: true,
      [utils.asGridCord(55,19)]: true,
      [utils.asGridCord(55,20)]: true,
      [utils.asGridCord(55,21)]: true,
      [utils.asGridCord(55,22)]: true,
      [utils.asGridCord(55,23)]: true,
      [utils.asGridCord(55,24)]: true,
      [utils.asGridCord(55,25)]: true,
      [utils.asGridCord(55,26)]: true,

      // NEW: behindcouchwall: tile 53,19 to 51,19
      [utils.asGridCord(53,19)]: true,
      [utils.asGridCord(52,19)]: true,
      [utils.asGridCord(51,19)]: true,
    },
  };

  window.MapsConfig.Basil_House_FROM_ROOM2 = {
    lowerSrc: "./map46.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(25),
        y: utils.withGrid(26),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),

      DoorBackToBasilStreet: new Doors({
        x: utils.withGrid(49),
        y: utils.withGrid(27),
        src: "./invisdoor.png",
        changeMap: "Basil_Street",
        invisible: true
      }),

      DoorToRoom1: new Doors({
        x: utils.withGrid(48),
        y: utils.withGrid(20),
        src: "./invisdoor.png",
        changeMap: "Room1",
        invisible: true
      }),

      DoorInteractToRoom2: new Doors({
        x: utils.withGrid(25),
        y: utils.withGrid(25),
        src: "./invisdoor.png",
        changeMap: "Room2",
        invisible: true
      }),
    },

    triggers: {
      [utils.asGridCord(49,27)]: ['onStepTrigger', 'Basil_Street', 'noSFX'],
      [utils.asGridCord(48,20)]: ['onStepTrigger', 'Room1', 'noSFX'],
      [utils.asGridCord(25,25)]: ['onPressTrigger', 'Room2', 'changeMap', 'door'],
    },

    walls: {},
  };

  window.MapsConfig.Room1 = {
    lowerSrc: "./map46.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(20),
        y: utils.withGrid(26),
        src: "./sprites/chars/sunny.png",
        direction: "down",
        offsetY: -6,
      }),

      DoorBackToBasilHouse: new Doors({
        x: utils.withGrid(20),
        y: utils.withGrid(27),
        src: "./invisdoor.png",
        changeMap: "Basil_House",
        invisible: true
      }),
    },

    triggers: {
      [utils.asGridCord(20,27)]: ['onStepTrigger', 'Basil_House', 'noSFX'],
    },

    walls: {},
  };

  window.MapsConfig.Room2 = {
    lowerSrc: "./map46.png",
    upperSrc: "",
    doorsSrc: "./sprites/places/doors.png",

    gameObjects: {
      Sunny: new Person({
        isPlayerControled: true,
        x: utils.withGrid(21),
        y: utils.withGrid(49),
        src: "./sprites/chars/sunny.png",
        direction: "up",
        offsetY: -6,
      }),

      DoorBackToBasilHouse2: new Doors({
        x: utils.withGrid(21),
        y: utils.withGrid(50),
        src: "./invisdoor.png",
        changeMap: "Basil_House_FROM_ROOM2",
        invisible: true
      }),
    },

    triggers: {
      [utils.asGridCord(21,50)]: ['onStepTrigger', 'Basil_House_FROM_ROOM2', 'noSFX'],
    },

    walls: {},
  };
})();