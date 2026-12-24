import { useEffect, useRef, useState } from "react";
import { NAV, PERSON } from "../content";
import { goTo, lockScroll, reducedMotion } from "../lib/scroll";
import Television from "./Television";

// A red studio: the TV previews whichever button you point at on the remote.
export default function Menu({ open, onClose, children }) {
  const ref = useRef(null);
  const [preview, setPreview] = useState("works");
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!open || ref.current.open) return;
    ref.current.showModal();
    lockScroll(true);
  }, [open]);

  // Collapse the picture to a dot, then really close.
  const leave = (target) => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(
      () => {
        ref.current.close();
        setLeaving(false);
        lockScroll(false);
        onClose();
        if (target) goTo(target);
      },
      reducedMotion() ? 0 : 420
    );
  };
  const follow = (event, target) => {
    event.preventDefault();
    leave(target);
  };
  const look = (event) => {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    const { style } = event.currentTarget;
    style.setProperty("--mx", event.clientX / window.innerWidth - 0.5);
    style.setProperty("--my", event.clientY / window.innerHeight - 0.5);
  };

  return (
    <dialog
      ref={ref}
      className={`menu ${leaving ? "leaving" : ""}`}
      aria-label="Menu"
      onPointerMove={look}
      onCancel={(event) => {
        event.preventDefault();
        leave();
      }}
    >
      <div className="menu-picture">
        <div className="studio" aria-hidden="true" />
        <div className="menu-set" aria-hidden="true">
          <div className="menu-tv">
            <i className="menu-tv-shadow" />
            <i className="menu-tv-side" />
            {open && <Television channel={preview} />}
          </div>
        </div>
        <nav className="menu-set">
          <div className="remote box">
            <span className="remote-title">Menu</span>
            <i className="remote-light" />
            <ul className="remote-panel">
              {NAV.map((item) => (
                <li key={item.target} className={item.key}>
                  <a
                    href={item.target}
                    onClick={(event) => follow(event, item.target)}
                    onPointerEnter={() => setPreview(item.preview)}
                    onFocus={() => setPreview(item.preview)}
                  >
                    <span>{item.label}</span>
                    <b className="box" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="menu-links">
          <span>
            <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </span>
          <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        </div>
      </div>
      <div className="bar">
        <a className="logo" href="#top" aria-label="Back to the top" onClick={(event) => follow(event, "#top")}>
          SK
        </a>
        <button type="button" className="keycap" onClick={() => leave()}>
          Close
        </button>
      </div>
      {open && children}
      <i className="menu-flare" aria-hidden="true" />
    </dialog>
  );
}
