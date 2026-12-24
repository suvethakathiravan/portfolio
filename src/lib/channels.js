// Animated artwork for every TV channel, drawn on a 320x240 canvas.
export const W = 320;
export const H = 240;
const TAU = Math.PI * 2;

const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const dot = (c, x, y, r, fill) => {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fill();
};

function burst(c, a, b, t, cx = W / 2, cy = H / 2, n = 16) {
  c.fillStyle = a;
  c.fillRect(0, 0, W, H);
  c.fillStyle = b;
  for (let i = 0; i < n; i++) {
    const s = (i / n) * TAU + t * 0.12;
    c.beginPath();
    c.moveTo(cx, cy);
    c.arc(cx, cy, 320, s, s + TAU / n / 2);
    c.fill();
  }
}

const rand = seeded(77);
const NODES = Array.from({ length: 20 }, (_, i) => ({
  x: 30 + (i % 5) * 65 + (rand() - 0.5) * 36,
  y: 34 + Math.floor(i / 5) * 57 + (rand() - 0.5) * 28,
  r: 6 + rand() * 6,
  mule: [6, 13, 17].includes(i),
}));
const LINKS = NODES.flatMap((a, i) =>
  NODES.map((b, j) => ({ i, j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
    .filter((l) => l.j > i && l.d < 84)
);

function mule(c, t) {
  c.fillStyle = "#1231c4";
  c.fillRect(0, 0, W, H);
  c.strokeStyle = "#2b52f0";
  c.lineWidth = 1;
  for (let i = 0; i < W; i += 20) c.strokeRect(i, -1, 20, H + 2);
  for (let i = 0; i < H; i += 20) c.strokeRect(-1, i, W + 2, 20);
  LINKS.forEach(({ i, j }, k) => {
    const a = NODES[i], b = NODES[j], hot = a.mule || b.mule;
    c.strokeStyle = hot ? "#ff4fc3" : "#7fe6ff";
    c.lineWidth = hot ? 3 : 1.5;
    c.beginPath();
    c.moveTo(a.x, a.y);
    c.lineTo(b.x, b.y);
    c.stroke();
    const f = (t * (hot ? 0.7 : 0.3) + k * 0.37) % 1;
    c.fillStyle = "#fff200";
    c.fillRect(a.x + (b.x - a.x) * f - 3, a.y + (b.y - a.y) * f - 3, 6, 6);
  });
  NODES.forEach((n) => {
    if (n.mule) {
      const p = (t * 1.2) % 1;
      c.strokeStyle = `rgba(255,242,0,${1 - p})`;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(n.x, n.y, 14 + p * 20, 0, TAU);
      c.stroke();
    }
    dot(c, n.x, n.y, n.mule ? 15 : n.r + 2, "#0a0a24");
    dot(c, n.x, n.y, n.mule ? 12 : n.r, n.mule ? "#ff2d55" : "#e9fbff");
    if (n.mule) {
      c.fillStyle = "#fff";
      c.fillRect(n.x - 2, n.y - 7, 4, 8);
      c.fillRect(n.x - 2, n.y + 3, 4, 4);
    }
  });
}

function brain(c, t) {
  c.fillStyle = "#06141c";
  c.fillRect(0, 0, W, H);
  c.save();
  c.translate(W / 2, H / 2);
  c.fillStyle = "#cfeee6";
  c.beginPath(); c.ellipse(0, 0, 84, 104, 0, 0, TAU); c.fill();
  c.fillStyle = "#0b2a33";
  c.beginPath(); c.ellipse(0, 0, 76, 96, 0, 0, TAU); c.fill();
  [-1, 1].forEach((side) => {
    c.save();
    c.scale(side, 1);
    c.beginPath(); c.ellipse(35, 0, 33, 84, 0, 0, TAU); c.clip();
    c.fillStyle = "#1fc7a6";
    c.fillRect(0, -100, 90, 200);
    c.strokeStyle = "#0a5a55";
    c.lineWidth = 4.5;
    c.lineJoin = "round";
    for (let k = -7; k < 8; k++) {
      c.beginPath();
      for (let x = 0; x <= 72; x += 3) {
        const y = k * 14 + Math.sin(x * 0.34 + k * 2.6) * 6.5 + Math.sin(x * 0.13 + k * 4.1) * 6;
        if (x) c.lineTo(x, y); else c.moveTo(x, y);
      }
      c.stroke();
    }
    c.restore();
  });
  c.fillStyle = "#0b2a33";
  c.beginPath(); c.ellipse(-13, 4, 8, 26, 0.25, 0, TAU); c.ellipse(13, 4, 8, 26, -0.25, 0, TAU); c.fill();
  const pulse = 1 + Math.sin(t * 5) * 0.12;
  dot(c, 38, -34, 17 * pulse, "#ff4fc3");
  dot(c, 38, -34, 9 * pulse, "#fff200");
  c.strokeStyle = "#fff200";
  c.lineWidth = 3;
  const s = 27;
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => {
    c.beginPath();
    c.moveTo(38 + a * s, -34 + b * (s - 12));
    c.lineTo(38 + a * s, -34 + b * s);
    c.lineTo(38 + a * (s - 12), -34 + b * s);
    c.stroke();
  });
  c.restore();
  const y = (Math.sin(t * 0.9) * 0.5 + 0.5) * H;
  c.fillStyle = "rgba(127,255,220,.22)";
  c.fillRect(0, y - 18, W, 18);
  c.fillStyle = "#b9fff0";
  c.fillRect(0, y, W, 2);
}

function lost(c, t) {
  c.fillStyle = "#ff5fa8";
  c.fillRect(0, 0, W, H);
  for (let y = 0; y < 9; y++)
    for (let x = 0; x < 12; x++) dot(c, x * 30 + (y % 2) * 15, y * 30, 5, "#ff86bf");
  const bob = (k) => Math.sin(t * 1.8 + k) * 6;
  c.lineJoin = "round";
  c.lineCap = "round";
  const ink = "#1a0b22";

  c.save();
  c.translate(110, 118 + bob(0));
  c.rotate(-0.3 + Math.sin(t) * 0.06);
  c.strokeStyle = ink; c.lineWidth = 12;
  c.beginPath(); c.moveTo(0, -40); c.lineTo(0, 62); c.arc(-13, 62, 13, 0, Math.PI); c.stroke();
  c.strokeStyle = "#fff6dc"; c.lineWidth = 5; c.stroke();
  c.fillStyle = "#fff200"; c.strokeStyle = ink; c.lineWidth = 5;
  c.beginPath(); c.arc(0, 0, 74, Math.PI, 0);
  for (let i = 0; i < 4; i++) c.arc(55.5 - i * 37, 0, 18.5, 0, Math.PI, true);
  c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "#1e63ff";
  c.beginPath(); c.moveTo(0, -74); c.quadraticCurveTo(-36, -50, -37, 0); c.arc(-18.5, 0, 18.5, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
  c.restore();

  c.save();
  c.translate(240, 76 + bob(2));
  c.rotate(0.5);
  c.strokeStyle = ink; c.lineWidth = 20;
  const key = () => { c.beginPath(); c.arc(0, 0, 18, 0, TAU); c.moveTo(18, 0); c.lineTo(66, 0); c.lineTo(66, 14); c.moveTo(48, 0); c.lineTo(48, 12); c.stroke(); };
  key(); c.strokeStyle = "#ffa51f"; c.lineWidth = 10; key();
  c.restore();

  c.save();
  c.translate(238, 178 + bob(4));
  c.rotate(-0.12);
  c.fillStyle = "#38e0d0"; c.strokeStyle = ink; c.lineWidth = 5;
  c.beginPath(); c.roundRect(-42, -28, 84, 58, 8); c.fill(); c.stroke();
  c.fillStyle = "#fff6dc"; c.fillRect(-30, -14, 26, 30);
  c.fillStyle = ink; c.fillRect(4, -10, 28, 5); c.fillRect(4, 1, 28, 5); c.fillRect(4, 12, 16, 5);
  c.restore();
}

function finance(c, t) {
  burst(c, "#0fa05f", "#12b56c", t);
  const ink = "#062a1c";
  [0.35, 0.55, 0.45, 0.75, 0.95].forEach((v, i) => {
    const h = 150 * v * (0.86 + 0.14 * Math.sin(t * 1.6 + i));
    const x = 34 + i * 54;
    c.fillStyle = ink; c.fillRect(x + 5, 212 - h + 5, 36, h);
    c.fillStyle = i === 4 ? "#ff5a1f" : "#fff6dc"; c.fillRect(x, 212 - h, 36, h);
    c.strokeStyle = ink; c.lineWidth = 4; c.strokeRect(x, 212 - h, 36, h);
  });
  c.fillStyle = ink; c.fillRect(20, 210, 282, 6);
  [[76, 62, 0], [150, 46, 2]].forEach(([x, y, k]) => {
    const squash = Math.cos(t * 2.2 + k), w = Math.max(0.12, Math.abs(squash));
    c.save();
    c.translate(x, y + Math.sin(t * 2 + k) * 5);
    c.scale(w, 1);
    dot(c, 0, 0, 31, ink); dot(c, 0, 0, 27, "#ffd400"); dot(c, 0, 0, 20, "#fff200");
    c.fillStyle = ink; c.font = "900 28px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("₹", 0, 2);
    c.restore();
  });
}

function chip(c, t) {
  burst(c, "#fff200", "#ffd000", t);
  c.save();
  c.translate(W / 2, H / 2);
  c.rotate(Math.sin(t * 0.8) * 0.08);
  c.fillStyle = "#17120f";
  for (let i = -3; i <= 3; i++) {
    c.fillRect(i * 17 - 4, -86, 8, 172);
    c.fillRect(-86, i * 17 - 4, 172, 8);
  }
  c.beginPath(); c.roundRect(-66, -66, 132, 132, 10); c.fill();
  c.fillStyle = "#1e9c5b"; c.fillRect(-52, -52, 104, 104);
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 5; x++) {
      c.fillStyle = Math.sin(t * 4 + x * 1.9 + y * 2.7) > 0.1 ? "#fff200" : "#0f5f38";
      c.fillRect(-44 + x * 18.5, -44 + y * 18.5, 14, 14);
    }
  c.restore();
}

function shapes(c, t) {
  burst(c, "#e0107c", "#c4086a", t, W / 2, H / 2, 20);
  const ink = "#1a0b22";
  c.strokeStyle = ink; c.lineWidth = 5;
  c.fillStyle = "#38e0d0"; c.fillRect(38, 40 + Math.sin(t) * 5, 68, 68); c.strokeRect(38, 40 + Math.sin(t) * 5, 68, 68);
  dot(c, 252, 162, 40, ink); dot(c, 252, 162, 35, "#1e63ff");
  c.fillStyle = "#ff8a1f"; c.beginPath(); c.moveTo(238, 26); c.lineTo(286, 100); c.lineTo(196, 96); c.closePath(); c.fill(); c.stroke();
  const wave = Math.sin(t * 1.4) * 34;
  const curve = () => { c.beginPath(); c.moveTo(48, 186); c.bezierCurveTo(100, 60 + wave, 200, 230 - wave, 272, 70); c.stroke(); };
  c.lineWidth = 15; curve(); c.strokeStyle = "#fff200"; c.lineWidth = 8; curve();
  c.strokeStyle = "#fff"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(48, 186); c.lineTo(100, 60 + wave); c.moveTo(272, 70); c.lineTo(200, 230 - wave); c.stroke();
  [[48, 186], [272, 70], [100, 60 + wave], [200, 230 - wave]].forEach(([x, y]) => {
    c.fillStyle = "#fff"; c.fillRect(x - 6, y - 6, 12, 12); c.strokeStyle = ink; c.lineWidth = 3; c.strokeRect(x - 6, y - 6, 12, 12);
  });
}

function search(c, t) {
  burst(c, "#22d3c5", "#4be6d6", t, W / 2, H / 2, 24);
  const ink = "#0c1c33";
  for (let i = 0; i < 4; i++) {
    const y = 30 + i * 48;
    const lit = Math.floor(t * 0.8) % 4 === i;
    c.fillStyle = ink; c.fillRect(43, y + 5, 240, 36);
    c.fillStyle = lit ? "#fff200" : "#fff6dc"; c.fillRect(38, y, 240, 36);
    c.strokeStyle = ink; c.lineWidth = 4; c.strokeRect(38, y, 240, 36);
    c.fillStyle = "#1e63ff"; c.fillRect(50, y + 9, 120 - i * 14, 7);
    c.fillStyle = ink; c.fillRect(50, y + 22, 190 - i * 22, 4);
  }
  const x = 214 + Math.sin(t * 0.9) * 40, y = 118 + Math.cos(t * 1.1) * 48;
  c.lineCap = "round";
  c.strokeStyle = ink; c.lineWidth = 20; c.beginPath(); c.moveTo(x + 26, y + 26); c.lineTo(x + 58, y + 58); c.stroke();
  c.strokeStyle = "#ff3d8b"; c.lineWidth = 11; c.stroke();
  dot(c, x, y, 38, ink); dot(c, x, y, 32, "#ff3d8b"); dot(c, x, y, 25, "#dffcff");
  c.fillStyle = "#fff"; c.fillRect(x - 14, y - 12, 10, 10);
}

function globe(c, t) {
  burst(c, "#1846e0", "#2a5cff", t);
  dot(c, 166, 126, 82, "#0a0f33");
  dot(c, 160, 120, 82, "#0a0f33");
  dot(c, 160, 120, 77, "#8fe9ff");
  c.save();
  c.beginPath(); c.arc(160, 120, 77, 0, TAU); c.clip();
  [[0, -26, 44, 26], [20, 26, 26, 40], [130, -20, 54, 34], [156, 36, 28, 18], [235, -40, 32, 18]].forEach(([lx, ly, rx, ry]) => {
    const p = ((lx + t * 26) % 300) - 150;
    c.fillStyle = "#fff200";
    c.beginPath(); c.ellipse(160 + p, 120 + ly, rx, ry, 0.3, 0, TAU); c.fill();
  });
  c.strokeStyle = "#0a0f33"; c.lineWidth = 3;
  [-45, 0, 45].forEach((y) => { c.beginPath(); c.moveTo(80, 120 + y); c.lineTo(240, 120 + y); c.stroke(); });
  for (let i = 0; i < 4; i++) {
    const rx = Math.abs(Math.cos(t * 0.35 + (i * Math.PI) / 4)) * 77;
    c.beginPath(); c.ellipse(160, 120, rx, 77, 0, 0, TAU); c.stroke();
  }
  c.restore();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + t * 0.3;
    dot(c, 160 + Math.cos(a) * 102, 120 + Math.sin(a) * 102, 6, i % 2 ? "#ff5fa8" : "#fff6dc");
  }
}

function apk(c, t) {
  burst(c, "#7ddc1f", "#96ee35", t, W / 2, H / 2, 20);
  const ink = "#12210a";
  c.save();
  c.translate(118, 120);
  c.rotate(-0.08);
  c.fillStyle = ink; c.beginPath(); c.roundRect(-52, -100, 116, 208, 16); c.fill();
  c.fillStyle = "#fff6dc"; c.beginPath(); c.roundRect(-50, -92, 100, 184, 8); c.fill();
  const icons = ["#1e63ff", "#ff9d1c", "#e0107c", "#22d3c5", "#ff2d2d", "#7b3dff", "#ffd400", "#1e63ff", "#22b45b"];
  icons.forEach((fill, i) => {
    const bad = i === 4;
    const x = -40 + (i % 3) * 29 + (bad ? Math.sin(t * 28) * 1.5 : 0), y = -70 + Math.floor(i / 3) * 40;
    c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, 23, 23, 5); c.fill();
    if (bad) {
      c.fillStyle = "#fff"; c.fillRect(x + 10, y + 4, 4, 9); c.fillRect(x + 10, y + 16, 4, 4);
      c.strokeStyle = ink; c.lineWidth = 4; c.strokeRect(x - 5, y - 5, 33, 33);
    }
  });
  c.fillStyle = "#ff2d2d"; c.fillRect(-50, -90 + ((t * 0.35) % 1) * 176, 100, 4);
  c.restore();
  // Risk gauge
  c.lineCap = "butt";
  c.strokeStyle = ink; c.lineWidth = 34; c.beginPath(); c.arc(238, 142, 48, Math.PI * 0.98, TAU * 1.01); c.stroke();
  ["#22b45b", "#ffd400", "#ff2d2d"].forEach((fill, i) => {
    c.strokeStyle = fill; c.lineWidth = 24;
    c.beginPath(); c.arc(238, 142, 48, Math.PI * (1 + i / 3), Math.PI * (1 + (i + 1) / 3)); c.stroke();
  });
  const a = Math.PI * (1.82 + Math.sin(t * 3) * 0.06);
  c.strokeStyle = ink; c.lineWidth = 8; c.beginPath(); c.moveTo(238, 142); c.lineTo(238 + Math.cos(a) * 50, 142 + Math.sin(a) * 50); c.stroke();
  dot(c, 238, 142, 11, ink);
}

function rag(c, t) {
  burst(c, "#5a22d6", "#6a31ee", t, 220, 110, 18);
  const ink = "#160838";
  for (let i = 0; i < 3; i++) {
    const y = 26 + i * 68, hit = Math.floor(t * 0.9) % 3 === i;
    c.fillStyle = ink; c.fillRect(31, y + 5, 62, 54);
    c.fillStyle = hit ? "#fff200" : "#fff6dc"; c.fillRect(26, y, 62, 54);
    c.strokeStyle = ink; c.lineWidth = 4; c.strokeRect(26, y, 62, 54);
    c.fillStyle = ink;
    for (let k = 0; k < 4; k++) c.fillRect(34, y + 10 + k * 10, k === 3 ? 26 : 46, 4);
    const f = (t * 0.9) % 1;
    if (hit) { c.fillStyle = "#fff200"; c.fillRect(92 + f * 40, y + 27 + (104 - y - 27) * f - 5, 10, 10); }
  }
  c.fillStyle = ink; c.beginPath(); c.roundRect(141, 39, 154, 118, 14); c.fill();
  c.beginPath(); c.moveTo(170, 150); c.lineTo(164, 188); c.lineTo(206, 152); c.fill();
  c.fillStyle = "#38e0d0"; c.beginPath(); c.roundRect(141, 39, 146, 110, 12); c.fill();
  c.fillStyle = ink;
  const typed = (t * 0.45) % 1.3;
  [118, 100, 70].forEach((w, i) => c.fillRect(155, 56 + i * 16, Math.max(0, Math.min(w, (typed * 3 - i) * w)), 7));
  c.strokeStyle = ink; c.lineWidth = 4; c.strokeRect(155, 112, 118, 20);
  const level = 0.5 + Math.sin(t * 1.3) * 0.38;
  c.fillStyle = level > 0.55 ? "#22b45b" : "#ff2d55"; c.fillRect(158, 115, 112 * level, 14);
}

function trophy(c, t) {
  burst(c, "#e8280c", "#ff4a1c", t, W / 2, H / 2, 18);
  const ink = "#2a0a02";
  c.save();
  c.translate(160, 112 + Math.sin(t * 2) * 4);
  c.lineCap = "round"; c.lineJoin = "round";
  const handles = () => { c.beginPath(); c.arc(-50, -34, 24, 0, TAU); c.moveTo(74, -34); c.arc(50, -34, 24, 0, TAU); c.stroke(); };
  c.strokeStyle = ink; c.lineWidth = 20; handles();
  c.strokeStyle = "#ffb300"; c.lineWidth = 10; handles();
  c.strokeStyle = ink; c.lineWidth = 6;
  c.fillStyle = "#ffb300"; c.beginPath(); c.rect(-9, 30, 18, 34); c.fill(); c.stroke();
  c.fillStyle = "#17120f"; c.beginPath(); c.rect(-46, 62, 92, 30); c.fill(); c.stroke();
  c.fillStyle = "#fff200"; c.fillRect(-26, 72, 52, 10);
  c.beginPath(); c.moveTo(-56, -76); c.lineTo(56, -76); c.quadraticCurveTo(54, 36, 0, 38); c.quadraticCurveTo(-54, 36, -56, -76); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = "#e8280c"; c.beginPath();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU - Math.PI / 2, r = i % 2 ? 11 : 26; c.lineTo(Math.cos(a) * r, -26 + Math.sin(a) * r); }
  c.closePath(); c.fill();
  c.restore();
  for (let i = 0; i < 22; i++) {
    c.fillStyle = ["#fff200", "#38e0d0", "#ff5fa8", "#fff6dc"][i % 4];
    c.fillRect((i * 53 + Math.sin(t + i) * 12) % W, (i * 37 + t * (26 + (i % 5) * 9)) % H, 7, 7);
  }
}

function browser(c, t) {
  burst(c, "#ff9410", "#ffab2e", t, W / 2, H / 2, 20);
  const ink = "#1c0d02";
  c.fillStyle = ink; c.fillRect(38, 34, 256, 184);
  c.fillStyle = "#fff6dc"; c.fillRect(30, 26, 256, 184);
  c.strokeStyle = ink; c.lineWidth = 5; c.strokeRect(30, 26, 256, 184);
  c.fillStyle = "#1846e0"; c.fillRect(32, 28, 252, 24);
  ["#ff2d55", "#fff200", "#38e0d0"].forEach((f, i) => dot(c, 46 + i * 17, 40, 5, f));
  // Page blocks pop into place, hold, then rebuild.
  const step = (t * 1.4) % 8;
  [[44, 64, 228, 48, "#e0107c"], [44, 122, 70, 74, "#38e0d0"], [123, 122, 70, 74, "#fff200"], [202, 122, 70, 74, "#22b45b"]].forEach(([x, y, w, h, fill], i) => {
    const k = Math.min(1, Math.max(0, step - i));
    if (!k) { c.strokeStyle = "#1c0d0255"; c.lineWidth = 2; c.strokeRect(x, y, w, h); return; }
    c.fillStyle = fill; c.fillRect(x, y + (h * (1 - k)) / 2, w, h * k);
    c.strokeStyle = ink; c.lineWidth = 4; c.strokeRect(x, y + (h * (1 - k)) / 2, w, h * k);
  });
  if (step > 1) { c.fillStyle = "#fff"; c.fillRect(58, 78, 104, 9); c.fillRect(58, 93, 66, 6); }
}

function posters(c, t) {
  burst(c, "#0e9f9a", "#14b8b0", t, W / 2, 260, 26);
  const ink = "#06201f";
  ["#1846e0", "#ff9410", "#e0107c", "#fff200", "#ff4a1c"].forEach((fill, i) => {
    c.save();
    c.translate(160, 300);
    c.rotate((i - 2) * 0.27 + Math.sin(t * 1.2 + i * 0.6) * 0.025);
    c.translate(0, -190);
    c.fillStyle = ink; c.fillRect(-34, -44, 78, 110);
    c.fillStyle = fill; c.fillRect(-39, -50, 78, 110);
    c.strokeStyle = ink; c.lineWidth = 4; c.strokeRect(-39, -50, 78, 110);
    c.fillStyle = "#fff6dc";
    if (i === 0) dot(c, 0, -10, 22, "#fff6dc");
    if (i === 1) { c.beginPath(); c.moveTo(0, -36); c.lineTo(26, 12); c.lineTo(-26, 12); c.fill(); }
    if (i === 2) { c.beginPath(); c.moveTo(0, -38); c.quadraticCurveTo(4, -12, 28, -10); c.quadraticCurveTo(4, -8, 0, 18); c.quadraticCurveTo(-4, -8, -28, -10); c.quadraticCurveTo(-4, -12, 0, -38); c.fill(); }
    if (i === 3) for (let k = 0; k < 4; k++) { c.fillStyle = ink; c.fillRect(-26, -36 + k * 14, 52, 7); }
    if (i === 4) { c.fillRect(-24, -34, 22, 44); c.fillRect(4, -34, 22, 44); }
    c.fillStyle = ink; c.fillRect(-26, 32, 52, 5); c.fillRect(-26, 42, 32, 5);
    c.restore();
  });
}

export const CHANNELS = { apk, mule, rag, brain, lost, finance, trophy, browser, chip, posters, shapes, search, globe };

export function drawStatic(c) {
  for (let y = 0; y < H; y += 4)
    for (let x = 0; x < W; x += 4) {
      const v = (Math.random() * 235) | 0;
      c.fillStyle = `rgb(${v},${v},${v})`;
      c.fillRect(x, y, 4, 4);
    }
}
