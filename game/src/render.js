// render.js — draws one suspect room panel and its 20 named props.
// Both panels use this exact code; only the lie-mutated props differ.

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawPropShape(ctx, prop, cx, cy, s) {
  const c = prop.color;
  ctx.fillStyle = c;
  ctx.strokeStyle = "rgba(0,0,0,0.55)";
  ctx.lineWidth = 2;
  const t = prop.type;
  if (t === "clock") {
    ctx.beginPath(); ctx.arc(cx, cy, 22 * s, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#1a1226"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 12 * s, cy - 10 * s);
    ctx.moveTo(cx, cy); ctx.lineTo(cx - 4 * s, cy - 16 * s); ctx.stroke();
  } else if (t === "window" || t === "portrait" || t === "mirror" || t === "sign") {
    rr(ctx, cx - 24 * s, cy - 26 * s, 48 * s, 52 * s, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    rr(ctx, cx - 18 * s, cy - 20 * s, 36 * s, 40 * s, 3); ctx.fill();
    if (t === "window") {
      ctx.strokeStyle = "#1a1226";
      ctx.beginPath(); ctx.moveTo(cx, cy - 26 * s); ctx.lineTo(cx, cy + 26 * s);
      ctx.moveTo(cx - 24 * s, cy); ctx.lineTo(cx + 24 * s, cy); ctx.stroke();
    }
    if (t === "sign") {
      ctx.fillStyle = "#1a1226"; ctx.font = "bold " + Math.round(11 * s) + "px sans-serif";
      ctx.textAlign = "center"; ctx.fillText(prop.text, cx, cy + 4 * s);
    }
  } else if (t === "cat") {
    ctx.beginPath(); ctx.ellipse(cx, cy + 8 * s, 22 * s, 14 * s, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 16 * s, cy - 8 * s, 11 * s, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 8 * s, cy - 16 * s); ctx.lineTo(cx + 11 * s, cy - 26 * s); ctx.lineTo(cx + 15 * s, cy - 17 * s);
    ctx.moveTo(cx + 18 * s, cy - 17 * s); ctx.lineTo(cx + 23 * s, cy - 26 * s); ctx.lineTo(cx + 25 * s, cy - 15 * s);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1a1226";
    ctx.beginPath(); ctx.arc(cx + 13 * s, cy - 9 * s, 2 * s, 0, 7); ctx.arc(cx + 20 * s, cy - 9 * s, 2 * s, 0, 7); ctx.fill();
  } else if (t === "lamp" || t === "candle" || t === "chandelier") {
    ctx.beginPath();
    ctx.moveTo(cx - 20 * s, cy - 4 * s); ctx.lineTo(cx + 20 * s, cy - 4 * s);
    ctx.lineTo(cx + 11 * s, cy - 26 * s); ctx.lineTo(cx - 11 * s, cy - 26 * s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath(); ctx.arc(cx, cy + 4 * s, 9 * s, 0, 7); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy + 10 * s); ctx.lineTo(cx, cy + 26 * s); ctx.stroke();
  } else if (t === "plant" || t === "vase") {
    ctx.beginPath();
    ctx.moveTo(cx - 13 * s, cy + 6 * s); ctx.lineTo(cx + 13 * s, cy + 6 * s);
    ctx.lineTo(cx + 9 * s, cy + 26 * s); ctx.lineTo(cx - 9 * s, cy + 26 * s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#5cb85c"; ctx.lineWidth = 4;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx, cy + 6 * s);
      ctx.quadraticCurveTo(cx + i * 9 * s, cy - 12 * s, cx + i * 13 * s, cy - 24 * s); ctx.stroke();
    }
  } else if (t === "key") {
    ctx.lineWidth = 6; ctx.strokeStyle = c;
    ctx.beginPath(); ctx.arc(cx - 12 * s, cy, 11 * s, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 2 * s, cy); ctx.lineTo(cx + 26 * s, cy);
    ctx.moveTo(cx + 18 * s, cy); ctx.lineTo(cx + 18 * s, cy + 11 * s);
    ctx.moveTo(cx + 26 * s, cy); ctx.lineTo(cx + 26 * s, cy + 14 * s); ctx.stroke();
  } else if (t === "books" || t === "shelf" || t === "chessboard") {
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = ["#c94f4f", "#4f8ac9", "#5cb85c", c][i % 4];
      rr(ctx, cx - 24 * s + i * 13 * s, cy - 22 * s + (i % 2) * 5 * s, 10 * s, 44 * s, 2);
      ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#6a4a2c"; ctx.fillRect(cx - 28 * s, cy + 22 * s, 56 * s, 6 * s);
  } else if (t === "door" || t === "curtain" || t === "rug") {
    rr(ctx, cx - 20 * s, cy - 28 * s, 40 * s, 56 * s, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(0,0,0,0.4)"; ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(cx + i * 12 * s, cy - 24 * s); ctx.lineTo(cx + i * 12 * s, cy + 24 * s); ctx.stroke();
    }
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath(); ctx.arc(cx + 13 * s, cy, 4 * s, 0, 7); ctx.fill();
  } else if (t === "globe" || t === "fishbowl" || t === "birdcage") {
    ctx.beginPath(); ctx.arc(cx, cy - 4 * s, 22 * s, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy - 4 * s, 10 * s, 22 * s, 0, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 22 * s, cy - 4 * s); ctx.lineTo(cx + 22 * s, cy - 4 * s); ctx.stroke();
    ctx.fillStyle = "#6a4a2c"; ctx.fillRect(cx - 14 * s, cy + 18 * s, 28 * s, 7 * s);
  } else if (t === "table" || t === "chair" || t === "sofa" || t === "cushion") {
    rr(ctx, cx - 26 * s, cy - 12 * s, 52 * s, 20 * s, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(cx - 22 * s, cy + 8 * s, 7 * s, 20 * s);
    ctx.fillRect(cx + 15 * s, cy + 8 * s, 7 * s, 20 * s);
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    rr(ctx, cx - 20 * s, cy - 20 * s, 16 * s, 14 * s, 4); ctx.fill();
    rr(ctx, cx + 4 * s, cy - 20 * s, 16 * s, 14 * s, 4); ctx.fill();
  } else if (t === "umbrella" || t === "hat") {
    ctx.beginPath(); ctx.arc(cx, cy + 4 * s, 26 * s, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = c; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy + 4 * s); ctx.lineTo(cx, cy + 24 * s); ctx.stroke();
  } else if (t === "telescope") {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.6);
    rr(ctx, -28 * s, -8 * s, 56 * s, 16 * s, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = c; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy + 6 * s); ctx.lineTo(cx - 14 * s, cy + 28 * s);
    ctx.moveTo(cx, cy + 6 * s); ctx.lineTo(cx + 14 * s, cy + 28 * s); ctx.stroke();
  } else {
    // cup, bottle, teapot, shoe, radio, phone, suitcase, fireplace: vessel box
    rr(ctx, cx - 18 * s, cy - 20 * s, 36 * s, 44 * s, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    rr(ctx, cx - 12 * s, cy - 14 * s, 24 * s, 16 * s, 4); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx + 22 * s, cy + 2 * s, 9 * s, -1.2, 1.2); ctx.stroke();
  }
  // pattern band: 0 plain, 1 stripes, 2 dots — a lie can flip it
  if (prop.pattern === 1) {
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillRect(cx - 20 * s, cy + 14 * s, 40 * s, 5 * s);
  } else if (prop.pattern === 2) {
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.arc(cx + i * 13 * s, cy + 16 * s, 3.4 * s, 0, 7); ctx.fill();
    }
  }
}

export function drawProp(ctx, prop, panelX, panelY) {
  if (!prop.present) return;
  const cx = panelX + prop.slot.x + prop.slot.w / 2;
  const cy = panelY + prop.slot.y + prop.slot.h / 2 - 4;
  // shadow: direction is itself a lie type
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(cx + prop.shadow * 10, cy + 30, 24, 6, 0, 0, 7);
  ctx.fill();
  const copies = prop.duplicated ? [-16, 16] : [0];
  for (const dx of copies) {
    ctx.save();
    ctx.translate(cx + dx, cy);
    if (prop.mirrored) ctx.scale(-1, 1);
    ctx.rotate(prop.angle);
    ctx.translate(-cx - dx, -cy);
    drawPropShape(ctx, prop, cx + dx, cy, prop.scale * (prop.duplicated ? 0.8 : 1));
    ctx.restore();
  }
  // count pips (books/cups multiply)
  if (prop.count > 1) {
    ctx.fillStyle = "#ffe9a8";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("×" + prop.count, cx + 24, cy - 20);
  }
  // name label — the ledger accuses props by this name
  ctx.fillStyle = "rgba(255,244,214,0.92)";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(prop.type.toUpperCase(), cx, panelY + prop.slot.y + prop.slot.h - 1);
}

export function drawRoomPanel(ctx, scene, props, x, y, w, h, label) {
  const fam = scene.family;
  ctx.fillStyle = fam.wall;
  rr(ctx, x, y, w, h, 10); ctx.fill();
  ctx.fillStyle = fam.floor;
  ctx.fillRect(x + 3, y + h - 62, w - 6, 59);
  ctx.strokeStyle = fam.trim; ctx.lineWidth = 3;
  rr(ctx, x, y, w, h, 10); ctx.stroke();
  // wallpaper dots
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) {
    ctx.beginPath(); ctx.arc(x + 22 + i * 36, y + 22 + j * 38, 3, 0, 7); ctx.fill();
  }
  for (const prop of props) drawProp(ctx, prop, x, y);
  ctx.fillStyle = "rgba(10,6,24,0.78)";
  ctx.fillRect(x + 3, y + h - 24, w - 6, 21);
  ctx.fillStyle = fam.trim;
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, x + w / 2, y + h - 9);
}
