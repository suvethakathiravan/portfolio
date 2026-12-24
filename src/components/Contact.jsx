import { useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAILJS, PERSON } from "../content";
import PixelText from "./PixelText";
import Star from "./Star";

const EMPTY = { name: "", email: "", project: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          name: form.name,
          from_name: form.name,
          from_email: form.email,
          message: `${form.project}\n\nFrom ${form.name}, ${form.email}`,
        },
        { publicKey: EMAILJS.publicKey }
      );
      setForm(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  // If sending is blocked (ad blockers do this), the same message can still go
  // out through the visitor's own email app.
  const fallback = `mailto:${PERSON.email}?subject=${encodeURIComponent(`Message from ${form.name}`)}&body=${encodeURIComponent(form.project)}`;

  return (
    <footer id="contact" className="contact">
      <Star style={{ left: "6%", top: "12%", "--s": 5, "--d": 1 }} />
      <Star style={{ left: "90%", top: "20%", "--s": 7, "--d": 3 }} />
      <Star style={{ left: "10%", top: "72%", "--s": 3, "--d": 5 }} />
      <PixelText as="h2" text={"LET'S BUILD\nSOMETHING REAL"} size={34} depth={[4, 4]} />
      <p className="lede">Got a project, a role, or a genuinely hard problem you're stuck on? Those are the ones I like best.</p>

      <div className="order">
        {status === "sent" ? (
          <p className="sent" role="status">
            <b>Message sent.</b> Thanks for reaching out. I'll reply within a day or two.
          </p>
        ) : (
          <form onSubmit={submit}>
            <label>
              Name
              <input type="text" autoComplete="name" required value={form.name} onChange={set("name")} />
            </label>
            <label>
              Email
              <input type="email" autoComplete="email" required value={form.email} onChange={set("email")} />
            </label>
            <label className="wide">
              What are you building?
              <textarea rows="4" required value={form.project} onChange={set("project")} />
            </label>
            {status === "error" && (
              <p className="wide error" role="alert">
                That didn't send. An ad blocker or a weak connection may have stopped it. Try again, or{" "}
                <a href={fallback}>send it from your email app</a>.
              </p>
            )}
            <button type="submit" className="big-button wide" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>

      <p className="direct">
        Or email direct
        <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
      </p>
      <ul className="socials">
        <li><a className="keycap" href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a className="keycap" href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
      </ul>
      <small>Chennai, India. ©2026 {PERSON.full}</small>
    </footer>
  );
}
