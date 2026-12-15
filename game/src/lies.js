// lies.js — the 12 named lie types. A lie mutates one prop in the right
// panel only, and carries the accusation the evidence ledger records.
import { PROP_COLORS, seededRandom, LIES_PER_SCENE } from "./rooms.js";

export const LIE_TYPES = [
  { id: "vanished", verb: "vanished" },
  { id: "recolored", verb: "changed colour" },
  { id: "moved", verb: "moved" },
  { id: "mirrored", verb: "faces the other way" },
  { id: "duplicated", verb: "has a twin now" },
  { id: "text", verb: "rewrote its label" },
  { id: "shadow", verb: "casts its shadow backwards" },
  { id: "resized", verb: "grew" },
  { id: "rotated", verb: "tilted" },
  { id: "pattern", verb: "changed its pattern" },
  { id: "count", verb: "multiplied" },
  { id: "moving", verb: "keeps moving when unwatched" },
];

function accuse(type, prop) {
  const name = "the " + prop.type;
  switch (type.id) {
    case "vanished": return name + " vanished";
    case "recolored": return name + " changed colour";
    case "moved": return name + " moved by itself";
    case "mirrored": return name + " faces the other way";
    case "duplicated": return "a second " + prop.type + " appeared";
    case "text": return name + " lied about \"" + prop.text + "\"";
    case "shadow": return name + "'s shadow points backwards";
    case "resized": return name + " grew overnight";
    case "rotated": return name + " tilted on its own";
    case "pattern": return name + " changed its pattern";
    case "count": return "the " + prop.type + "s multiplied";
    case "moving": return name + " moves when unwatched";
    default: return name + " is lying";
  }
}

function mutate(type, prop, rnd) {
  const p = { ...prop, slot: { ...prop.slot } };
  switch (type.id) {
    case "vanished": p.present = false; break;
    case "recolored": {
      let c = PROP_COLORS[Math.floor(rnd() * PROP_COLORS.length)];
      if (c === p.color) c = PROP_COLORS[(PROP_COLORS.indexOf(c) + 5) % PROP_COLORS.length];
      p.color = c; break;
    }
    case "moved": p.slot.x += 26; p.slot.y -= 14; break;
    case "mirrored": p.mirrored = true; break;
    case "duplicated": p.duplicated = true; break;
    case "text": p.text = p.text === "7:04" ? "7:40" : "NOTHING HERE"; break;
    case "shadow": p.shadow = -1; break;
    case "resized": p.scale = 1.45; break;
    case "rotated": p.angle = 0.42; break;
    case "pattern": p.pattern = (p.pattern + 1) % 3; break;
    case "count": p.count = prop.count + 2; break;
    case "moving": p.slot.x += 30; break;
  }
  return p;
}

// Pick 12 distinct props, one lie type each (all 12 types, shuffled order).
// Returns { rightProps, lies } where each lie knows its prop and accusation.
export function plantLies(scene) {
  const rnd = seededRandom(555000 + scene.number * 104729);
  const order = scene.props.map((p) => p.id);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const types = [...LIE_TYPES];
  for (let i = types.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [types[i], types[j]] = [types[j], types[i]];
  }
  const rightProps = scene.props.map((p) => ({ ...p, slot: { ...p.slot } }));
  const lies = [];
  for (let k = 0; k < LIES_PER_SCENE; k++) {
    const propId = order[k];
    const type = types[k];
    rightProps[propId] = mutate(type, scene.props[propId], rnd);
    lies.push({
      propId,
      type: type.id,
      accusation: accuse(type, scene.props[propId]),
      found: false,
      moving: type.id === "moving",
    });
  }
  return { rightProps, lies };
}
