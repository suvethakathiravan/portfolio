import { useEffect, useRef, useState } from "react";
import { goTo, reducedMotion } from "../lib/scroll";
import { fontReady } from "../lib/pixelText";
import Menu from "./Menu";

export function Loader() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    let live = true;
    let ready = false;
    let value = 0;
    Promise.race([fontReady(), new Promise((r) => setTimeout(r, 3000))]).then(() => (ready = true));
    const timer = setInterval(() => {
      value = Math.min(ready ? 100 : 90, value + 7);
      setCount(value);
      if (value < 100) return;
      clearInterval(timer);
      setPhase("on");
      setTimeout(() => live && setPhase("done"), reducedMotion() ? 0 : 700);
    }, 40);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, []);

  if (phase === "done") return null;
  return (
    <div className={`loader ${phase}`} aria-hidden="true">
      <span>{count}%</span>
    </div>
  );
}

// Film grain, scanlines and tube vignette over the whole page.
export function Tube() {
  const ref = useRef(null);
  useEffect(() => {
    const size = 200;
    const canvas = Object.assign(document.createElement("canvas"), { width: size, height: size });
    const ctx = canvas.getContext("2d");
    const noise = ctx.createImageData(size, size);
    for (let i = 0; i < noise.data.length; i += 4) {
      const v = Math.random() > 0.5 ? 255 : 0;
      noise.data.set([v, v, v, Math.random() * 32], i);
    }
    ctx.putImageData(noise, 0, 0);
    ref.current.style.backgroundImage = `url(${canvas.toDataURL()})`;
  }, []);
  return (
    <div className="tube" aria-hidden="true">
      <div ref={ref} className="grain" />
      <div className="lines" />
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="bar">
        <a
          className="logo"
          href="#top"
          aria-label="Back to the top"
          onClick={(event) => {
            event.preventDefault();
            goTo("#top");
          }}
        >
          SK
        </a>
        <button type="button" className="keycap" aria-haspopup="dialog" onClick={() => setOpen(true)}>
          Menu
        </button>
      </header>
      <Menu open={open} onClose={() => setOpen(false)}>
        <Tube />
      </Menu>
    </>
  );
}
