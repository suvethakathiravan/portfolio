import { useEffect, useRef, useState } from "react";
import { BIO, JOURNEY, PERSON, PROCESS, SERVICES, TOOLS } from "../content";
import { reducedMotion, useScrollProgress } from "../lib/scroll";
import Curtains from "./Curtains";
import PixelText from "./PixelText";
import Portrait from "./Portrait";
import Star from "./Star";
import Television from "./Television";

function Intro() {
  return (
    <div className="intro">
      <div className="ellipse sky" />
      <Portrait alt={`Portrait of ${PERSON.full}`} />
      <div className="intro-title">
        <PixelText as="h2" text={"ABOUT\nME"} size={42} fill="#fff3e2" depth={[4, 4]} />
        <p className="signature">{PERSON.full}</p>
      </div>
    </div>
  );
}

function Bio() {
  const ref = useRef(null);
  const words = BIO.split(" ");
  useScrollProgress(
    ref,
    (progress) => {
      const lit = reducedMotion() ? words.length : progress * words.length * 1.1;
      [...ref.current.children].forEach((span, i) => {
        span.style.opacity = Math.min(1, Math.max(0.18, lit - i));
      });
    },
    "top 75%",
    "bottom 60%"
  );
  return (
    <div className="bio">
      <p ref={ref}>
        {words.map((word, i) => (
          <span key={i}>{word} </span>
        ))}
      </p>
    </div>
  );
}

function Ticker() {
  return (
    <div className="ticker">
      <ul className="sr-only">
        {TOOLS.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1, 2, 3].map((n) => (
          <span key={n}>
            {TOOLS.map((tool) => (
              <b key={tool}>
                {tool} <i>✦</i>
              </b>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

function Services() {
  const [index, setIndex] = useState(0);
  const active = SERVICES[index];
  const ref = useRef(null);

  // Pin by the bottom edge, so a list taller than the screen is seen in full
  // before the curtains close over it.
  useEffect(() => {
    const el = ref.current;
    const fit = () => el.style.setProperty("--pin", `${Math.min(0, window.innerHeight - el.offsetHeight)}px`);
    const watcher = new ResizeObserver(fit);
    watcher.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      watcher.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <div className="services" ref={ref}>
      <div className="sunburst" aria-hidden="true" />
      <h2 className="badge teal">Services</h2>
      <div className="service-words">
        {SERVICES.map((s, i) => (
          <button
            key={s.word}
            type="button"
            aria-pressed={i === index}
            aria-label={s.title}
            onMouseEnter={() => setIndex(i)}
            onFocus={() => setIndex(i)}
            onClick={() => setIndex(i)}
          >
            <PixelText text={s.word} size={38} fill={i === index ? "#fff3e2" : "#ffe500"} depth={[-4, 3]} />
          </button>
        ))}
      </div>
      <div className="service-card" aria-live="polite">
        <h3>{active.title}</h3>
        <p>{active.blurb}</p>
        <ul>
          {active.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Process() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  useScrollProgress(
    ref,
    (progress) => setStep(Math.min(PROCESS.length - 1, Math.floor(progress * PROCESS.length))),
    "top 55%",
    "bottom 55%"
  );
  return (
    <div className="process">
      <ol ref={ref}>
        {PROCESS.map(({ title, text }, i) => (
          <li key={title} className={i === step ? "lit" : ""}>
            <h3>{title}</h3>
            <span className="number" aria-hidden="true">
              <Star />
              <b>0{i + 1}</b>
              <Star />
            </span>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Journey() {
  const ref = useRef(null);
  const wall = useRef(null);
  const [index, setIndex] = useState(0);
  useScrollProgress(ref, (progress) => {
    setIndex(Math.min(JOURNEY.length - 1, Math.floor(progress * JOURNEY.length)));
    if (!reducedMotion()) wall.current.style.setProperty("--slide", progress);
  });
  const stop = JOURNEY[index];
  return (
    <div className="journey" id="journey" ref={ref} style={{ height: `${100 + JOURNEY.length * 80}vh` }}>
      <div className="pin">
        <div className="wall" ref={wall} aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i}>
              <PixelText text="JOURNEY JOURNEY JOURNEY JOURNEY" size={30} fill="#ffeea0" outlineWidth={0} depth={[0, 0]} />
            </div>
          ))}
        </div>
        <h2 className="sr-only">Journey</h2>
        <div className="journey-main">
          <Television channel={stop.channel} />
          <div className="caption" key={stop.title}>
            <p className="year">{stop.date}</p>
            <h3>{stop.title}</h3>
            <p>{stop.text}</p>
            {stop.link && (
              <a href={stop.link.href} target="_blank" rel="noopener noreferrer">
                {stop.link.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="framed" aria-label="About">
      <div className="frame" aria-hidden="true" />
      <Intro />
      <Bio />
      <Ticker />
      <div id="services" className="act">
        <Services />
        <Curtains lines={["How I", "Work"]} />
      </div>
      <Process />
      <Journey />
    </section>
  );
}
