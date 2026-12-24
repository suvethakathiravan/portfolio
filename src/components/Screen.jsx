import { useEffect, useRef } from "react";
import { CHANNELS, H, W, drawStatic } from "../lib/channels";
import { PREVIEWS } from "../lib/previews";
import { reducedMotion } from "../lib/scroll";

// A CRT picture. Changing `channel` plays a burst of static first.
const PICTURES = { ...CHANNELS, ...PREVIEWS };

export default function Screen({ channel, active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const still = reducedMotion();
    const began = performance.now();
    let frame = 0;
    let last = 0;
    let visible = true;

    const paint = (now) => {
      ctx.save();
      if (!still && now - began < 280) drawStatic(ctx);
      else PICTURES[channel](ctx, still ? 1 : now / 1000);
      ctx.restore();
    };
    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (!visible || now - last < 40) return;
      last = now;
      paint(now);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(canvas);
    paint(began);
    if (!still) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [channel, active]);

  return (
    <span className="screen" aria-hidden="true">
      <canvas ref={canvasRef} width={W} height={H} />
    </span>
  );
}
