// main.js — THE ROOM IS LYING: game state, evidence ledger, verdict meter.
// 24 suspect rooms, 12 lies each (288 total), 12 lie types, 36 named props.
// Click a difference in either panel to accuse it; wrong clicks burn one of
// 3 accusation tokens. One lie moves if unwatched for 20 seconds.
import { buildScene, TOTAL_SCENES, LIES_PER_SCENE } from "./rooms.js";
import { plantLies } from "./lies.js";
import { drawRoomPanel } from "./render.js";

const W = 1280, H = 480;
const LEFT = { x: 16, y: 62, w: 430, h: 352 };
const RIGHT = { x: 462, y: 62, w: 430, h: 352 };
const SIDE = { x: 908, y: 62, w: 356, h: 352 };

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const state = {
  sceneNumber: 14,
  tier: "CASE FILE",
  tokens: 3,
  secondsLeft: 147,
  message: "Click a lie in either picture to accuse the room.",
  hintPropId: -1,
  cleared: false,
  lastFindAt: performance.now(),
};
let scene, rightProps, lies;

function loadScene(n, preFound) {
  state.sceneNumber = n;
  state.cleared = false;
  state.hintPropId = -1;
  scene = buildScene(n);
  const planted = plantLies(scene);
  rightProps = planted.rightProps;
  lies = planted.lies;
  for (let i = 0; i < Math.min(preFound || 0, lies.length); i++) lies[i].found = true;
  state.lastFindAt = performance.now();
}

const foundCount = () => lies.filter((l) => l.found).length;
const credibility = () => Math.round(100 - (foundCount() / LIES_PER_SCENE) * 100);

function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

function drawHeader() {
  ctx.fillStyle = "#17102a"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#ffe9a8";
  ctx.font = "900 34px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("THE ROOM IS LYING", 16, 40);
  ctx.fillStyle = "#cdbcf0";
  ctx.font = "italic 15px Georgia, serif";
  ctx.fillText("every difference is a lie the room told — accuse all 12", 398, 40);
  // scene progress + suspect
  ctx.textAlign = "right";
  ctx.fillStyle = "#ffe9a8";
  ctx.font = "bold 17px sans-serif";
  ctx.fillText("Scene " + state.sceneNumber + " / " + TOTAL_SCENES, 1264, 26);
  ctx.fillStyle = "#cdbcf0";
  ctx.font = "13px sans-serif";
  ctx.fillText(scene.family.name + " · suspect: " + scene.family.suspect, 1264, 46);
}

function drawMarkers(panel, props) {
  for (const lie of lies) {
    const prop = props[lie.propId];
    const cx = panel.x + prop.slot.x + prop.slot.w / 2;
    const cy = panel.y + prop.slot.y + prop.slot.h / 2 - 4;
    if (lie.found) {
      ctx.strokeStyle = "#7ce87c"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, 34, 0, 7); ctx.stroke();
      ctx.fillStyle = "#7ce87c";
      ctx.beginPath(); ctx.arc(cx + 26, cy - 26, 11, 0, 7); ctx.fill();
      ctx.fillStyle = "#10240f"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("✓", cx + 26, cy - 21);
    } else if (lie.propId === state.hintPropId) {
      ctx.strokeStyle = "#ffd24c"; ctx.lineWidth = 3; ctx.setLineDash([7, 6]);
      ctx.beginPath(); ctx.arc(cx, cy, 38, 0, 7); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
}

function drawSidebar() {
  const { x, y, w } = SIDE;
  ctx.fillStyle = "#221845"; rr(x, y, w, SIDE.h, 10); ctx.fill();
  ctx.strokeStyle = "#c9a24b"; ctx.lineWidth = 3; rr(x, y, w, SIDE.h, 10); ctx.stroke();
  // counter of how many remain — the screenshot requirement, huge
  const remaining = LIES_PER_SCENE - foundCount();
  ctx.textAlign = "center";
  ctx.fillStyle = remaining === 0 ? "#7ce87c" : "#ffdf6b";
  ctx.font = "900 31px sans-serif";
  ctx.fillText(remaining === 0 ? "ROOM CONFESSED!" : remaining + " LIES STILL HIDING", x + w / 2, y + 42);
  // verdict meter
  ctx.fillStyle = "#cdbcf0"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("ROOM CREDIBILITY", x + 16, y + 66);
  ctx.textAlign = "right";
  ctx.fillText(credibility() + "%", x + w - 16, y + 66);
  ctx.fillStyle = "#120c24"; rr(x + 16, y + 74, w - 32, 15, 8); ctx.fill();
  ctx.fillStyle = credibility() > 40 ? "#e87c4c" : "#7ce87c";
  if (credibility() > 0) { rr(x + 16, y + 74, (w - 32) * credibility() / 100, 15, 8); ctx.fill(); }
  // evidence ledger: each found lie as a named accusation
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 15px sans-serif"; ctx.textAlign = "left";
  ctx.fillText("EVIDENCE LEDGER", x + 16, y + 112);
  ctx.font = "13.5px sans-serif";
  let ly = y + 128;
  for (const lie of lies) {
    if (lie.found) {
      ctx.fillStyle = "#7ce87c";
      ctx.fillText("✓ " + lie.accusation, x + 16, ly);
    } else {
      ctx.fillStyle = "rgba(205,188,240,0.45)";
      ctx.fillText("·  a lie is still hiding…", x + 16, ly);
    }
    ly += 15.5;
  }
  // tokens + timer: the scarce resource as objects, not just a clock
  const mm = String(Math.floor(state.secondsLeft / 60));
  const ss = String(state.secondsLeft % 60).padStart(2, "0");
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 16px sans-serif";
  ctx.fillText("⚖ accusation tokens: " + "●".repeat(state.tokens) + "○".repeat(3 - state.tokens), x + 16, y + SIDE.h - 34);
  ctx.textAlign = "right";
  ctx.fillStyle = state.secondsLeft < 30 ? "#ff8a8a" : "#ffe9a8";
  ctx.fillText("⏱ " + mm + ":" + ss, x + w - 16, y + SIDE.h - 34);
  ctx.textAlign = "left"; ctx.fillStyle = "#cdbcf0"; ctx.font = "italic 13px sans-serif";
  ctx.fillText(state.message, x + 16, y + SIDE.h - 12);
}

function drawFooter() {
  ctx.fillStyle = "#0f0a20"; ctx.fillRect(0, 422, W, 58);
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 19px sans-serif"; ctx.textAlign = "center";
  ctx.fillText("24 suspect rooms · 288 lies · 12 lie types · 36 named props · 6 room families · 3 tiers + daily seed", W / 2, 448);
  ctx.fillStyle = "#cdbcf0"; ctx.font = "14px sans-serif";
  ctx.fillText("Click a difference to accuse · H = hint (burns a token) · N = next room · ←/→ change room · one lie moves if unwatched 20s", W / 2, 470);
}

function draw() {
  drawHeader();
  drawRoomPanel(ctx, scene, scene.props, LEFT.x, LEFT.y, LEFT.w, LEFT.h, "THE ROOM AS IT CLAIMS TO BE");
  drawRoomPanel(ctx, scene, rightProps, RIGHT.x, RIGHT.y, RIGHT.w, RIGHT.h, "THE ROOM AS IT REALLY IS");
  drawMarkers(LEFT, scene.props);
  drawMarkers(RIGHT, rightProps);
  drawSidebar();
  drawFooter();
}

function accuseAt(mx, my) {
  for (const panel of [LEFT, RIGHT]) {
    const props = panel === LEFT ? scene.props : rightProps;
    for (const prop of props) {
      const cx = panel.x + prop.slot.x + prop.slot.w / 2;
      const cy = panel.y + prop.slot.y + prop.slot.h / 2 - 4;
      if (Math.hypot(mx - cx, my - cy) < 40) {
        const lie = lies.find((l) => l.propId === prop.id);
        if (lie && !lie.found) {
          lie.found = true;
          state.hintPropId = -1;
          state.lastFindAt = performance.now();
          state.message = "Accused: " + lie.accusation + ".";
          if (foundCount() === LIES_PER_SCENE) {
            state.cleared = true;
            state.message = scene.family.suspect + " confesses. Press N for the next room.";
          }
        } else if (!lie) {
          state.tokens = Math.max(0, state.tokens - 1);
          state.message = "The " + prop.type + " is innocent. Token burned.";
        }
        draw();
        return;
      }
    }
  }
}

canvas.addEventListener("click", (e) => {
  const r = canvas.getBoundingClientRect();
  accuseAt((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height);
});
window.addEventListener("keydown", (e) => {
  if (e.key === "h" || e.key === "H") {
    const unfound = lies.filter((l) => !l.found);
    if (unfound.length && state.tokens > 0) {
      state.tokens--;
      state.hintPropId = unfound[0].propId;
      state.message = "A witness points at something…";
    }
  } else if (e.key === "n" || e.key === "N" || e.key === "ArrowRight") {
    loadScene(state.sceneNumber % TOTAL_SCENES + 1, 0);
    state.tokens = 3; state.secondsLeft = 180;
    state.message = "A new room. It is already lying.";
  } else if (e.key === "ArrowLeft") {
    loadScene((state.sceneNumber + TOTAL_SCENES - 2) % TOTAL_SCENES + 1, 0);
    state.tokens = 3; state.secondsLeft = 180;
  }
  draw();
});

// the moving lie: relocate if no find for 20 seconds
setInterval(() => {
  if (performance.now() - state.lastFindAt > 20000) {
    const lie = lies.find((l) => l.moving && !l.found);
    if (lie) {
      rightProps[lie.propId].slot.x =
        scene.props[lie.propId].slot.x + (rightProps[lie.propId].slot.x > scene.props[lie.propId].slot.x ? -30 : 30);
      state.message = "Something moved while you weren't looking…";
      state.lastFindAt = performance.now();
      draw();
    }
  }
}, 1000);
setInterval(() => {
  if (state.secondsLeft > 0 && !state.cleared) { state.secondsLeft--; draw(); }
}, 1000);

// Screenshot staging: ?shot=1..4 renders a real mid-game state deterministically.
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "2") { loadScene(3, 2); state.tokens = 2; state.secondsLeft = 164;
  state.hintPropId = lies.find((l) => !l.found).propId;
  state.message = "A witness points at something…"; }
else if (shot === "3") { loadScene(21, 11); state.tokens = 1; state.secondsLeft = 23;
  state.message = "One lie left. The room is sweating."; }
else if (shot === "4") { loadScene(24, 12); state.tokens = 2; state.secondsLeft = 96;
  state.cleared = true; state.message = "Dr. Comet confesses. Every room lied."; }
else { loadScene(14, 7); state.tokens = 3; state.secondsLeft = 147;
  state.message = "7 lies exposed. 5 still hiding."; }
draw();
