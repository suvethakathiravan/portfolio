// Chunky 1-bit lettering: text is drawn tiny, thresholded so every edge is a
// hard stair-step, then given an outline and an extruded shadow. CSS scales the
// small canvas back up with `image-rendering: pixelated`.

const FACE = "Lexend";
const newCanvas = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });

export const fontReady = (size = 40) =>
  document.fonts.load(`900 ${size}px ${FACE}`, "AZ").catch(() => {});

function drawMask({ text, size, arc, tracking, leading }) {
  const font = `900 ${size}px ${FACE}, "Arial Black", sans-serif`;
  const probe = newCanvas(1, 1).getContext("2d");
  probe.font = font;
  const lines = text.split("\n").map((line) => {
    const chars = [...line].map((ch) => ({ ch, w: probe.measureText(ch).width + tracking }));
    return { chars, width: chars.reduce((sum, c) => sum + c.w, 0) };
  });
  const maxWidth = Math.max(...lines.map((l) => l.width));
  const W = Math.ceil(maxWidth + size * 2);
  const H = Math.ceil(size * leading * lines.length + size * 1.5 + (arc ? maxWidth * arc * 0.4 : 0));
  const canvas = newCanvas(W, H);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  lines.forEach((line, row) => {
    const baseline = size * 1.2 + row * size * leading;
    const radius = arc ? line.width / arc : 0;
    let x = -line.width / 2;
    line.chars.forEach(({ ch, w }) => {
      const mid = x + w / 2;
      ctx.save();
      if (arc) {
        const angle = mid / radius;
        ctx.translate(W / 2 + Math.sin(angle) * radius, baseline + radius - Math.cos(angle) * radius);
        ctx.rotate(angle);
      } else {
        ctx.translate(W / 2 + mid, baseline);
      }
      ctx.fillText(ch, -tracking / 2, 0);
      ctx.restore();
      x += w;
    });
  });

  const image = ctx.getImageData(0, 0, W, H);
  const px = image.data;
  let left = W, right = 0, top = H, bottom = 0;
  for (let i = 3; i < px.length; i += 4) {
    const on = px[i] > 120;
    px[i] = on ? 255 : 0;
    if (on) {
      const n = (i - 3) / 4;
      const cx = n % W;
      const cy = (n / W) | 0;
      if (cx < left) left = cx;
      if (cx > right) right = cx;
      if (cy < top) top = cy;
      if (cy > bottom) bottom = cy;
    }
  }
  ctx.putImageData(image, 0, 0);
  return { canvas, left, top, w: Math.max(1, right - left + 1), h: Math.max(1, bottom - top + 1) };
}

function tint(mask, fill) {
  const { canvas, left, top, w, h } = mask;
  const out = newCanvas(w, h);
  const ctx = out.getContext("2d");
  ctx.drawImage(canvas, left, top, w, h, 0, 0, w, h);
  ctx.globalCompositeOperation = "source-in";
  if (Array.isArray(fill)) {
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    fill.forEach((c, i) => gradient.addColorStop(i / (fill.length - 1), c));
    ctx.fillStyle = gradient;
  } else {
    ctx.fillStyle = fill;
  }
  ctx.fillRect(0, 0, w, h);
  return out;
}

export function renderPixelText(target, options) {
  const {
    fill = "#fff200",
    outline = "#170b05",
    outlineWidth = 1,
    shadow = "#170b05",
    depth = [3, 3],
  } = options;
  const mask = drawMask({ size: 40, arc: 0, tracking: 0, leading: 0.95, ...options });
  const o = outlineWidth;
  const [dx, dy] = depth;
  target.width = mask.w + o * 2 + Math.abs(dx);
  target.height = mask.h + o * 2 + Math.abs(dy);
  const ctx = target.getContext("2d");
  const x0 = o + Math.max(0, -dx);
  const y0 = o + Math.max(0, -dy);

  const stamp = (layer, ox, oy) => {
    for (let i = -o; i <= o; i++) for (let j = -o; j <= o; j++) ctx.drawImage(layer, x0 + ox + i, y0 + oy + j);
  };
  const steps = Math.max(Math.abs(dx), Math.abs(dy));
  if (steps) {
    const layer = tint(mask, shadow);
    for (let s = steps; s > 0; s--) stamp(layer, Math.round((dx * s) / steps), Math.round((dy * s) / steps));
  }
  if (o) stamp(tint(mask, outline), 0, 0);
  ctx.drawImage(tint(mask, fill), x0, y0);
}
