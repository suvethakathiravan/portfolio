// Miniature versions of each section, shown on the TV in the menu.
import { CHANNELS, H, W } from "./channels";
import { fontReady, renderPixelText } from "./pixelText";

const TAU = Math.PI * 2;
const lettering = new Map();
let fontLoaded = false;

// Pixel lettering is rendered once and then reused every frame.
function word(text, options) {
  if (!fontLoaded) {
    fontReady().then(() => (fontLoaded = true));
    return null;
  }
  const key = text + JSON.stringify(options);
  if (!lettering.has(key)) {
    const canvas = document.createElement("canvas");
    renderPixelText(canvas, { text, ...options });
    lettering.set(key, canvas);
  }
  return lettering.get(key);
}

function stamp(c, text, x, y, options) {
  const canvas = word(text, options);
  if (canvas) c.drawImage(canvas, Math.round(x - canvas.width / 2), Math.round(y - canvas.height / 2));
}

function fill(c, color) {
  c.fillStyle = color;
  c.fillRect(0, 0, W, H);
}

function rays(c, base, ray, n, t) {
  fill(c, base);
  c.fillStyle = ray;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + t * 0.1;
    c.beginPath();
    c.moveTo(W / 2, H / 2);
    c.arc(W / 2, H / 2, 260, a, a + TAU / n / 2);
    c.fill();
  }
}

function sparkle(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x, y - r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.quadraticCurveTo(x, y, x, y + r);
  c.quadraticCurveTo(x, y, x - r, y);
  c.quadraticCurveTo(x, y, x, y - r);
  c.fill();
}

function insetTv(c, channel, t, x, y, w) {
  const h = w * 0.9;
  c.fillStyle = "#17120f";
  c.fillRect(x, y, w, h);
  c.save();
  c.beginPath();
  c.roundRect(x + w * 0.1, y + h * 0.09, w * 0.8, h * 0.66, 5);
  c.clip();
  c.translate(x + w * 0.1, y + h * 0.09);
  c.scale((w * 0.8) / W, (h * 0.66) / H);
  CHANNELS[channel](c, t);
  c.restore();
}

const serif = (c, size) => {
  c.font = `italic 900 ${size}px Fraunces, Georgia, serif`;
  c.textAlign = "center";
  c.textBaseline = "middle";
};

function home(c, t) {
  fill(c, "#c22a05");
  [[170, "#e8480f"], [112, "#f2601f"], [70, "#ff8338"]].forEach(([r, color]) => {
    const g = c.createRadialGradient(160, 132, r * 0.4, 160, 132, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "#b81f04");
    c.fillStyle = g;
    c.beginPath();
    c.arc(160, 132, r, 0, TAU);
    c.fill();
  });
  stamp(c, "SUVETHA", 160, 50, { size: 38, arc: 0.72, depth: [2, 3] });
  insetTv(c, ["apk", "mule", "rag", "brain", "lost", "finance"][Math.floor(t / 1.6) % 6], t, 110, 102, 100);
  sparkle(c, 254, 122, 15 + Math.sin(t * 3) * 4, "#ffb347");
  sparkle(c, 62, 178, 11 + Math.cos(t * 3) * 3, "#ffb347");
}

function works(c, t) {
  rays(c, "#f09000", "#ffcc10", 22, t);
  c.save();
  c.translate(160, 120);
  c.rotate(-0.33);
  c.fillStyle = "#fff3e2"; c.beginPath(); c.ellipse(0, 0, 134, 62, 0, 0, TAU); c.fill();
  c.fillStyle = "#1c63e6"; c.beginPath(); c.ellipse(0, 0, 129, 57, 0, 0, TAU); c.fill();
  c.restore();
  stamp(c, "WORKS", 160, 118, { size: 46, fill: ["#c81e0a", "#ff9a1f"], outline: "#fff6dc", depth: [0, 0] });
  sparkle(c, 276, 62, 18 + Math.sin(t * 3) * 4, "#fff3e2");
  sparkle(c, 44, 200, 16 + Math.cos(t * 3) * 4, "#ffe600");
}

function about(c, t) {
  fill(c, "#d00a70");
  c.save();
  c.translate(84, 138);
  c.rotate(0.5);
  c.fillStyle = "#17c0e6"; c.beginPath(); c.ellipse(0, 0, 118, 104, 0, 0, TAU); c.fill();
  c.restore();
  const portrait = document.querySelector("canvas.portrait");
  if (portrait?.width > 1) {
    const h = 300;
    c.drawImage(portrait, 8, 34 + Math.sin(t * 1.2) * 2, (h * portrait.width) / portrait.height, h);
  }
  stamp(c, "ABOUT\nME", 236, 112, { size: 30, fill: "#fff3e2", depth: [2, 2] });
}

function services(c, t) {
  rays(c, "#ff9d1c", "#ffe100", 16, t);
  const lit = Math.floor(t) % 4;
  ["DESIGN", "SOFTWARE", "AI & ML", "DATA"].forEach((text, i) =>
    stamp(c, text, 160, 45 + i * 50, { size: 42, fill: i === lit ? "#fff3e2" : "#ffe500", depth: [-3, 2] })
  );
}

function journey(c, t) {
  fill(c, "#ff9410");
  c.save();
  c.translate(160, 120);
  c.rotate(-0.35);
  for (let i = -4; i <= 4; i++) stamp(c, "JOURNEY JOURNEY JOURNEY", (i % 2 ? -1 : 1) * (Math.sin(t * 0.3) * 60) + i * 14, i * 42, { size: 32, fill: "#ffeea0", outlineWidth: 0, depth: [0, 0] });
  c.restore();
  insetTv(c, ["trophy", "browser", "chip", "posters", "shapes", "search", "globe"][Math.floor(t / 1.3) % 7], t, 82, 50, 156);
}

function credits(c, t) {
  fill(c, "#120807");
  c.font = "56px Yellowtail, cursive";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.save();
  c.beginPath(); c.rect(0, 92, W, 148); c.clip();
  for (let i = 0; i < 9; i++) {
    const y = 92 + ((i * 24 + 216 - ((t * 20) % 216)) % 216);
    c.fillStyle = "#ffb347"; c.fillRect(150 - 40 - (i % 3) * 12, y, 40 + (i % 3) * 12, 6);
    c.fillStyle = "#fff3e2"; c.fillRect(164, y, 60 + ((i * 7) % 4) * 14, 6);
  }
  c.restore();
  c.fillStyle = "#b31800"; c.fillText("Credits", 162, 54);
  c.fillStyle = "#ffd400"; c.fillText("Credits", 160, 51);
}

function contact(c, t) {
  fill(c, "#1b45d8");
  stamp(c, "LET'S BUILD", 160, 38, { size: 35, depth: [2, 2] });
  stamp(c, "SOMETHING", 160, 80, { size: 35, depth: [2, 2] });
  c.fillStyle = "#fff200"; c.fillRect(66, 112, 188, 112);
  c.fillStyle = "#e8280c"; c.fillRect(71, 117, 178, 102);
  c.fillStyle = "#fff3e2"; c.fillRect(82, 128, 74, 16); c.fillRect(164, 128, 74, 16); c.fillRect(82, 152, 156, 28);
  c.fillStyle = Math.sin(t * 4) > 0 ? "#fff200" : "#ffffff"; c.fillRect(82, 188, 156, 22);
  serif(c, 15);
  c.fillStyle = "#170b05"; c.fillText("Send message", 160, 199);
}

export const PREVIEWS = { home, works, about, services, journey, credits, contact };
