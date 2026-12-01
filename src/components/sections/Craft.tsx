import { skillGroups } from "@/content/skills";

export function Craft() {
  return (
    <section id="craft" className="chapter chapter--rule">
      <div className="chapter__head">
        <span className="kicker">Chapter 04 / Technical skills</span>
        <h2 className="chapter__title">What I actually use.</h2>
        <p className="chapter__lede">
          Grouped by what each tool is for. No percentages: they would be invented.
        </p>
      </div>
      <div className="craft">
        {skillGroups.map((g) => (
          <div key={g.label} className="craft__group" data-sc-in>
            <div className="craft__head">
              <h3 className="craft__label">{g.label}</h3>
              <span className="craft__note">{g.note}</span>
            </div>
            <ul className="craft__items">
              {g.items.map((i) => (<li key={i}>{i}</li>))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
