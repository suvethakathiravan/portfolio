import { useEffect, useRef } from "react";
import { fontReady, renderPixelText } from "../lib/pixelText";

// Real text stays in the DOM for screen readers; the canvas is decoration.
export default function PixelText({ as: Tag = "span", text, className = "", ...options }) {
  const canvasRef = useRef(null);
  const key = JSON.stringify(options);

  useEffect(() => {
    let live = true;
    const draw = () => {
      const canvas = canvasRef.current;
      if (!live || !canvas) return;
      renderPixelText(canvas, { text, ...JSON.parse(key) });
      canvas.style.width = `calc(var(--u) * ${canvas.width})`;
    };
    fontReady().then(draw);
    return () => {
      live = false;
    };
  }, [text, key]);

  return (
    <Tag className={`pixel-text ${className}`}>
      <span className="sr-only">{text.replace("\n", " ")}</span>
      <canvas ref={canvasRef} width="1" height="1" aria-hidden="true" />
    </Tag>
  );
}
