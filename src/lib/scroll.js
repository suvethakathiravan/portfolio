import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis = null;

export function startSmoothScroll() {
  if (reducedMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenis = null;
  };
}

export const lockScroll = (locked) => {
  if (locked) lenis?.stop();
  else lenis?.start();
  document.documentElement.classList.toggle("locked", locked);
};

export function goTo(target) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.6, force: true });
  else el.scrollIntoView();
}

// Calls `onProgress(0..1)` while `ref` passes through the viewport.
export function useScrollProgress(ref, onProgress, start = "top top", end = "bottom bottom") {
  const callback = useRef(onProgress);
  useEffect(() => {
    callback.current = onProgress;
  });
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start,
      end,
      onUpdate: (self) => callback.current(self.progress),
      onRefresh: (self) => callback.current(self.progress),
    });
    return () => trigger.kill();
  }, [ref, start, end]);
}
