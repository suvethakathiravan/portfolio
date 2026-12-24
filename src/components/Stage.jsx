import { useEffect, useRef, useState } from "react";
import { PERSON, PROJECTS } from "../content";
import { reducedMotion, useScrollProgress } from "../lib/scroll";
import PixelText from "./PixelText";
import Rays from "./Rays";
import Screen from "./Screen";
import Star from "./Star";
import Television from "./Television";

const clamp = (v) => Math.min(1, Math.max(0, v));
// Scroll distance (in screens) of the pinned stage: zoom, title card, projects.
const LENGTH = 2 + PROJECTS.length;

const HERO_STARS = [
  [7, 17, 1.6], [30, 35, 1.8], [75, 51, 6.5], [28, 74, 4], [93, 27, 1.6], [16, 76, 1.8], [88, 80, 2.6], [62, 9, 1.8],
];
const RAY_STARS = [
  [8, 18, 4.5], [67, 20, 1.6], [80, 39, 2.2], [11, 85, 4.2], [58, 78, 2.4], [90, 12, 1.2], [94, 82, 13], [36, 12, 1.4],
];

// Opening titles, then the camera flies through the TV into the works.
export default function Stage({ onOpen }) {
  const root = useRef(null);
  const hero = useRef(null);
  const [scene, setScene] = useState(0); // 0 titles, 1 "works" card, 2+ projects
  const [surf, setSurf] = useState(0);

  useScrollProgress(root, (progress) => {
    const at = progress * LENGTH;
    const zoom = clamp(at / 1.05);
    const el = hero.current;
    el.style.setProperty("--zoom", reducedMotion() ? 1 : 1 + zoom ** 3 * 9);
    el.style.setProperty("--titles", clamp(1 - zoom * 1.9));
    el.style.opacity = clamp((1 - zoom) / 0.22);
    el.style.visibility = zoom >= 1 ? "hidden" : "visible";
    setScene(at < 1 ? 0 : Math.min(PROJECTS.length + 1, Math.floor(at)));
  });

  useEffect(() => {
    if (scene !== 0 || reducedMotion()) return;
    const timer = setInterval(() => setSurf((n) => (n + 1) % PROJECTS.length), 2600);
    return () => clearInterval(timer);
  }, [scene]);

  const index = Math.max(0, scene - 2);
  const project = PROJECTS[index];

  return (
    <section ref={root} id="top" className="stage" style={{ height: `${(LENGTH + 1) * 100}vh` }}>
      <span id="works" className="anchor" style={{ top: "115vh" }} />
      <div className="pin">
        <div className="works">
          <Rays active />
          {RAY_STARS.map(([x, y, s], i) => (
            <Star key={i} style={{ left: `${x}%`, top: `${y}%`, "--s": s, "--d": i }} />
          ))}

          <div className={`card-works ${scene <= 1 ? "show" : ""}`} aria-hidden={scene > 1}>
            <div className="ellipse blue" />
            <PixelText as="h2" text="WORKS" size={44} fill={["#c81e0a", "#e8480c", "#ff9a1f"]} outline="#fff6dc" shadow="#fff6dc" depth={[0, 0]} />
            <span className="badge">Scroll</span>
            <Star className="cream a" />
            <Star className="cream b" />
          </div>

          {scene > 1 && (
            <div className="programme">
              <button type="button" className="crt" onClick={() => onOpen(index)} aria-label={`About ${project.title}`}>
                <Screen channel={project.channel} />
                {project.award && <span className="badge award">{project.award}</span>}
              </button>
              <PixelText key={project.short} as="h3" className="swap" text={project.short} size={30} fill="#fff3e2" depth={[-3, 3]} />
              <p className="logline">{project.logline}</p>
              <button type="button" className="text-link" onClick={() => onOpen(index)}>
                Watch the full story
              </button>
            </div>
          )}
        </div>

        <div ref={hero} className="hero">
          <div className="rings" aria-hidden="true">
            <i /><i /><i />
          </div>
          {HERO_STARS.map(([x, y, s], i) => (
            <Star key={i} style={{ left: `${x}%`, top: `${y}%`, "--s": s, "--d": i }} />
          ))}
          <div className="titles">
            <PixelText as="h1" className="name" text={PERSON.first} size={48} arc={0.72} tracking={1} depth={[3, 4]} />
            <p className="presents">Presents</p>
          </div>
          <div className="zoomer">
            <Television channel={PROJECTS[surf].channel} active={scene === 0} />
          </div>
          <p className="tagline">{PERSON.tagline}</p>
          <p className="cue">Scroll to the Program</p>
          <small className="corner left">{PERSON.full}</small>
          <small className="corner right">©2026</small>
        </div>
      </div>
    </section>
  );
}
