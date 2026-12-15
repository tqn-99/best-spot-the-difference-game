// rooms.js — the 24 suspect rooms: 6 families, 36 named props, seeded scenes.
export const ROOM_FAMILIES = [
  { id: "parlour", name: "The Parlour", wall: "#3d2c4e", floor: "#241a30", trim: "#c9a24b", suspect: "Madame Vex" },
  { id: "clockshop", name: "The Clock Shop", wall: "#173a3a", floor: "#0e2424", trim: "#d8b25c", suspect: "Old Tock" },
  { id: "nighttrain", name: "Night Train Cabin", wall: "#1d2a4a", floor: "#121b30", trim: "#e0c878", suspect: "The Conductor" },
  { id: "shipgalley", name: "Ship's Galley", wall: "#4a2c1d", floor: "#2e1a10", trim: "#e8a34c", suspect: "Cook Brine" },
  { id: "greenhouse", name: "The Greenhouse", wall: "#1e4028", floor: "#122818", trim: "#a8d86a", suspect: "Widow Fern" },
  { id: "observatory", name: "The Observatory", wall: "#141c3c", floor: "#0c1226", trim: "#8ab8e8", suspect: "Dr. Comet" },
];

// 36 named prop types; each draws from a shape family in render.js.
export const PROP_TYPES = [
  "clock", "window", "curtain", "portrait", "shelf", "books", "lamp", "table",
  "chair", "cup", "key", "plant", "cat", "rug", "door", "mirror", "candle",
  "bottle", "hat", "shoe", "umbrella", "globe", "teapot", "vase", "fireplace",
  "chandelier", "sofa", "cushion", "radio", "phone", "sign", "fishbowl",
  "birdcage", "suitcase", "telescope", "chessboard",
];

export const PROP_COLORS = [
  "#e8b34c", "#c94f4f", "#4f8ac9", "#5cb85c", "#b45cc9", "#e87c4c",
  "#4cc9c0", "#e8e0c8", "#c94f8a", "#7c9a4c", "#4c5cc9", "#d8a03c",
];

// Deterministic PRNG so every scene is the same on every machine.
export function seededRandom(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Slot grid inside one panel (panel-local coordinates, panel is 430x352).
const SLOTS = [];
for (let row = 0; row < 4; row++) {
  for (let col = 0; col < 5; col++) {
    SLOTS.push({ x: 18 + col * 82, y: 8 + row * 80, w: 72, h: 76 });
  }
}

// Build scene n (1..24): a family, 20 props in slots, each with attributes
// a lie can mutate. Same seed -> same room, byte for byte.
export function buildScene(sceneNumber) {
  const family = ROOM_FAMILIES[(sceneNumber - 1) % ROOM_FAMILIES.length];
  const rnd = seededRandom(1000 + sceneNumber * 7919);
  const types = [...PROP_TYPES];
  for (let i = types.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [types[i], types[j]] = [types[j], types[i]];
  }
  const props = SLOTS.map((slot, i) => ({
    id: i,
    type: types[i],
    slot,
    color: PROP_COLORS[Math.floor(rnd() * PROP_COLORS.length)],
    count: 1 + Math.floor(rnd() * 4),
    text: ["7:04", "NO ENTRY", "EST. 1893", "ROOM 9", "KEEP OUT", "TEA 5¢"][Math.floor(rnd() * 6)],
    angle: 0,
    scale: 1,
    mirrored: false,
    shadow: 1,
    pattern: Math.floor(rnd() * 3),
    present: true,
    duplicated: false,
  }));
  return { number: sceneNumber, family, props };
}

export const TOTAL_SCENES = 24;
export const LIES_PER_SCENE = 12;
