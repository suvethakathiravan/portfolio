import { useEffect, useRef } from "react";
import { PROJECTS } from "../content";
import { lockScroll } from "../lib/scroll";
import Television from "./Television";

// "TV guide" with the full write-up of each project.
export default function Guide({ index, onChange }) {
  const ref = useRef(null);
  const open = index !== null;
  const project = PROJECTS[index ?? 0];

  useEffect(() => {
    if (!open) return;
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    lockScroll(true);
  }, [open]);

  const closed = () => {
    lockScroll(false);
    onChange(null);
  };

  return (
    <dialog ref={ref} className="guide" aria-labelledby="guide-title" onClose={closed} data-lenis-prevent>
      <div className="guide-top">
        <div className="channels">
          {PROJECTS.map((p, i) => (
            <button key={p.short} type="button" className="keycap" aria-pressed={i === index} aria-label={p.title} onClick={() => onChange(i)}>
              CH {i + 1}
            </button>
          ))}
        </div>
        <button type="button" className="keycap" onClick={() => ref.current.close()}>
          Close
        </button>
      </div>
      {open && (
        <div className="guide-body">
          <Television channel={project.channel} />
          <div>
            <p className="year">{project.year}</p>
            <h2 id="guide-title">{project.title}</h2>
            <p className="guide-logline">{project.logline}</p>
            <p>{project.description}</p>
            <p className="metric">{project.metric}</p>
            <ul className="tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  );
}
