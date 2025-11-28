const ORIGINAL_ASSETS = [
  "./style.css",
  "./sprites/places/sunnyroom.png",
  "./sprites/chars/hero.png",
  "./tp.js",
  "./sprites/places/housekitchen-layout.png",
  "./map46.png",
  "./map45.png",
  "./sfx.js",
  "./sprites/places/parentsroom.png",
  "./index.html",
  "./triggersinit.js",
  "./sprites/others/sky.png",
  "./faraway/map13.png",
  "./sfx/MenuPress.ogg",
  "./overworldmaping.js",
  "./sw.js",
  "./sit/sunny_sit.png",
  "./sit/Bagel_sit.png",
  "./maps/backyard_maps.js",
  "./backyard/treehouse.png",
  "./backyard/map391.png",
  "./invisdoor.png",
  "./fonts/OMORI_GAME2.ttf",
  "./sfx/text1.ogg",
  "./sfx/Title.ogg",
  "./sprites/chars/bagel.png",
  "./sprites/others/title-menu/title-menu-anim-2.png",
  "./sprites/others/guide.png",
  "./utils.js",
  "./fonts/notosans_regular.ttf",
  "./sfx/DoorExit.ogg",
  "./sprites/chars/sunny.png",
  "./doors.js",
  "./sprites/others/title-menu/title-menu-anim-3.png",
  "./crossroads.png",
  "./sprites/places/housediner-layout.png",
  "./multiplayer.js",
  "./sfx/House.ogg",
  "./gameobject.js",
  "./backyard/map393.png",
  "./sprites/places/housebath.png",
  "./maps/sunny_room.js",
  "./sprites/others/pointer.png",
  "./person.js",
  "./sprites/chars/aubs.png",
  "./sprites/places/parentsroom-layout.png",
  "./sfx/MenuHover.ogg",
  "./sprites/others/icon.webp",
  "./sprites/chars/kel.png",
  "./sfx/DoorEnter.ogg",
  "./sprites/places/housestairs.png",
  "./sprites/places/housestairs-layout.png",
  "./sprites/others/Sunny-menu/Sunny-menu-3.png",
  "./sprites/others/mirror.webp",
  "./sprites/others/title-menu/title-menu.png",
  "./sprites/places/sunnyroom-layout.png",
  "./overworld.js",
  "./sprites/places/pianoroom.png",
  "./sprites/places/doors.png",
  "./sprites/others/title-menu/title-menu-anim-1.png",
  "./maps/house_hall.js",
  "./sprites/places/househall-layout.png",
  "./sprites/places/housekitchen.png",
  "./text/desc.js",
  "./sprites/places/househall.png",
  "./sprites/places/pianoroom-layout.png",
  "./sprites/places/housediner.png",
  "./sprites/places/housebath-layout.png",
  "./sprites/others/Sunny-menu/Sunny-menu-2.png",
  "./sprites/others/Sunny-menu/Sunny-menu-1.png",
  "./maps/house_kitchen.js",
  "./maps/house_stairs.js",
  "./maps/house_diner.js",
  "./mapsconfig.js",
  "./maps/piano_room.js",
  "./maps/house_maps.js",
  "./maps/house_bath.js",
  "./maps/parents_room.js",
  "./maps/world_maps.js",
  "./sprite.js",
  "./directioninput.js",
  "./patcher.js",
  "./init.js",
];

// Map: lowercase path (relative to root) -> correctly cased path
const CASE_MAP = ORIGINAL_ASSETS.reduce((acc, path) => {
  // Ensure path starts with ./ and is lowercased for lookup key
  const lookupKey = path.toLowerCase().startsWith("./")
    ? path.toLowerCase()
    : `./${path.toLowerCase()}`;
  acc[lookupKey] = path;
  return acc;
}, {});

function normalizePath(path) {
  if (!path) return path;

  // Remove query parameters or hash fragments temporarily
  const urlParts = path.split(/(\?|#)/);
  const base = urlParts[0];
  const suffix = urlParts.slice(1).join("");

  // Ensure base path is relative and clean up common prefixes
  let normalizedBase = base;
  if (normalizedBase.startsWith("http") || normalizedBase.startsWith("/")) {
    // Absolute URLs or external URLs are not handled by this local asset map
    return path;
  }

  if (!normalizedBase.startsWith("./")) {
    normalizedBase = `./${normalizedBase}`;
  }

  // Lookup using lowercase base path
  const lookupKey = normalizedBase.toLowerCase();

  if (CASE_MAP[lookupKey]) {
    return CASE_MAP[lookupKey] + suffix;
  }

  return path;
}

// --- Patching HTML Image and Audio elements for asset loading in JS ---

// 1. Patch Image.prototype.src setter
(function patchImageSrc() {
  try {
    const descriptor = Object.getOwnPropertyDescriptor(Image.prototype, "src");
    if (!descriptor || !descriptor.set) return;

    const originalSetter = descriptor.set;

    Object.defineProperty(Image.prototype, "src", {
      set: function (path) {
        const correctedPath = normalizePath(path);
        originalSetter.call(this, correctedPath);
      },
      configurable: true,
    });
  } catch (e) {
    console.warn("Failed to patch Image.prototype.src", e);
  }
})();

// 2. Patch HTMLAudioElement.prototype.src setter (for new Audio())
(function patchAudioSrc() {
  try {
    const AudioPrototype = window.Audio && window.Audio.prototype;
    if (!AudioPrototype) return;

    // Traverse up the prototype chain to find the 'src' setter (usually on HTMLMediaElement)
    let targetPrototype = AudioPrototype;
    let descriptor = Object.getOwnPropertyDescriptor(targetPrototype, "src");

    while (!descriptor && targetPrototype) {
      targetPrototype = Object.getPrototypeOf(targetPrototype);
      if (targetPrototype === Object.prototype || !targetPrototype) break;
      descriptor = Object.getOwnPropertyOwnPropertyDescriptor(
        targetPrototype,
        "src"
      );
    }

    const originalSetter = (descriptor && descriptor.set) ? descriptor.set : null;

    if (originalSetter) {
      Object.defineProperty(AudioPrototype, "src", {
        set: function (path) {
          const correctedPath = normalizePath(path);
          originalSetter.call(this, correctedPath);
        },
        configurable: true,
      });
    }
  } catch (e) {
    console.warn("Failed to patch Audio.prototype.src", e);
  }
})();

// Note: This file only intercepts JS assignments to element/object .src properties.
// It does not correct casing for assets loaded via HTML attributes (like <img src="..."> or <link href="...">)
// or CSS url() paths, as those are handled directly by the browser network stack outside of JS control flow.