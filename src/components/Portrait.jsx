import { useEffect, useRef } from "react";

// Scissor-cut outline around the figure in public/profile.png (1024 x 1536).
const CUT = [
  [560, 362], [640, 388], [706, 442], [736, 530], [760, 640], [796, 730], [848, 800], [866, 880],
  [872, 960], [884, 1060], [888, 1250], [866, 1400], [894, 1545], [230, 1545], [278, 1390], [296, 1306],
  [236, 1130], [226, 1010], [192, 960], [202, 890], [238, 850], [246, 780], [296, 690], [322, 590],
  [336, 500], [390, 424], [470, 376],
];
const STOPS = [
  [0, [22, 6, 24]], [0.16, [70, 12, 44]], [0.34, [226, 66, 34]], [0.55, [255, 176, 28]],
  [0.74, [255, 232, 92]], [1, [255, 250, 220]],
];

const LUT = Array.from({ length: 256 }, (_, i) => {
  const v = i / 255;
  const k = Math.max(1, STOPS.findIndex(([p]) => p >= v));
  const [p0, a] = STOPS[k - 1];
  const [p1, b] = STOPS[k];
  const f = (v - p0) / (p1 - p0);
  return a.map((c, j) => c + (b[j] - c) * f);
});

export default function Portrait({ alt }) {
  const ref = useRef(null);

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const canvas = ref.current;
      if (!canvas) return;
      const s = 0.75;
      const ox = 150, oy = 320;
      const w = (canvas.width = 780 * s);
      const h = (canvas.height = 1216 * s);
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const path = new Path2D();
      const mid = (a, b) => [((a[0] + b[0]) / 2 - ox) * s, ((a[1] + b[1]) / 2 - oy) * s];
      CUT.forEach((p, i) => {
        const next = CUT[(i + 1) % CUT.length];
        if (!i) path.moveTo(...mid(CUT[CUT.length - 1], p));
        path.quadraticCurveTo((p[0] - ox) * s, (p[1] - oy) * s, ...mid(p, next));
      });
      path.closePath();

      ctx.save();
      ctx.clip(path);
      ctx.drawImage(image, -ox * s, -oy * s, image.naturalWidth * s, image.naturalHeight * s);
      ctx.restore();
      const data = ctx.getImageData(0, 0, w, h);
      for (let i = 0; i < data.data.length; i += 4) {
        const x = (i / 4) % w, y = Math.floor(i / 4 / w);
        // Gentle halftone wobble, like cheap colour print.
        const dots = Math.sin((x + y) * 1.05) * Math.sin((x - y) * 1.05) * 12;
        const v = Math.min(255, Math.max(0, (data.data[i] - 14) * 1.22 + dots)) | 0;
        [data.data[i], data.data[i + 1], data.data[i + 2]] = LUT[v];
      }
      ctx.putImageData(data, 0, 0);
      ctx.globalCompositeOperation = "destination-over";
      ctx.strokeStyle = "#fff6dc";
      ctx.lineWidth = 16;
      ctx.lineJoin = "round";
      ctx.stroke(path);
    };
    image.src = "/profile.png";
  }, []);

  return <canvas ref={ref} className="portrait" role="img" aria-label={alt} />;
}
