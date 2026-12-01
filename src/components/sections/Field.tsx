import { experience } from "@/content/experience";

export function Field() {
  return (
    <section id="field" className="chapter chapter--rule">
      <div className="chapter__head">
        <span className="kicker">Chapter 05 / Experience</span>
        <h2 className="chapter__title">Networks, before software.</h2>
        <p className="chapter__lede">
          Two internships in telecommunications operations, both of which still
          shape how I build.
        </p>
      </div>
      <div className="field">
        {experience.map((e) => (
          <article key={e.org} className="field__item" data-sc-in>
            <div className="field__meta">
              <span className="mono">{e.kind}</span>
              <span className="mono">{e.period}</span>
            </div>
            <h3 className="field__org">{e.org}</h3>
            <p className="field__unit">{e.unit} - {e.place}</p>
            <ul className="field__points">
              {e.points.map((p) => (<li key={p}>{p}</li>))}
            </ul>
            <p className="field__bridge">{e.bridge}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
