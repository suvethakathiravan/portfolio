import { CREDITS, PERSON } from "../content";

export default function Credits() {
  return (
    <section id="credits" className="credits">
      <h2>Credits</h2>
      <p className="credits-lead">Written, designed and engineered by {PERSON.full}</p>
      <dl>
        {CREDITS.map(([role, names]) => (
          <div key={role}>
            <dt>{role}</dt>
            {names.map((name) => (
              <dd key={name}>{name}</dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  );
}
