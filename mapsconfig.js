// Ensure textConfig exists so maps can reference descriptions even if the text file hasn't loaded yet
window.textConfig = window.textConfig || {
  boxes: "",
  flovers: "",
  photos: "",
  piano: "",
  shelf: "",
  eshelf: "",
  windows: "",
  lamp: "",
  fakeflower: "",
  bathtub: "",
  watches: "",
  fireplace: "",
  momshelf: "",
  wardrobe: "",
  bed: "",
  mombed: "",
  table: "",
  basket: "",
  toilet: "",
  toiletshelf: "",
  rack: "",
  microwave: "",
  sink: "",
  pans: "",
  fridge: "",
  drawer: "",
  pc: "",
  phone: "",
  stickers: {
    sticker1: [""],
    sticker2: [""],
    sticker3: [""],
  },
};

// create empty MapsConfig to be populated by loaded modules
window.MapsConfig = window.MapsConfig || {};

// list of module files (relative to project root) that will populate MapsConfig
const MAP_MODULES = [
  './maps/house_stairs.js',
  './maps/sunny_room.js',
  './maps/house_bath.js',
  './maps/parents_room.js',
  './maps/piano_room.js',
  './maps/house_hall.js',
  './maps/house_kitchen.js',
  './maps/house_diner.js',
  './maps/backyard_maps.js',
  './maps/world_maps.js'
];

// simple loader: inject script tags sequentially and log results
(function loadMapModules(modules) {
  const head = document.head || document.getElementsByTagName('head')[0];
  let i = 0;
  function loadNext() {
    if (i >= modules.length) {
      console.info('[MapsConfig] All modules loaded.');
      return;
    }
    const src = modules[i++];
    const s = document.createElement('script');
    s.src = src;
    s.async = false; // preserve execution order
    s.onload = () => {
      console.info('[MapsConfig] Loaded', src);
      loadNext();
    };
    s.onerror = (e) => {
      console.warn('[MapsConfig] Failed to load', src, e);
      loadNext();
    };
    head.appendChild(s);
  }
  loadNext();
})(MAP_MODULES);

