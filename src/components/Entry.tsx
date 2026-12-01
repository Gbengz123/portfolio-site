import type { Project } from "@/content/types";

export function Entry({ project }: { project: Project }) {
  return (
    <article className="entry" data-sc-in>
      <span className="entry__num mono">{String(project.position).padStart(2, "0")}</span>

      <div className="entry__id">
        <h4 className="entry__name">{project.name}</h4>
        <ul className="entry__stack" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="entry__summary">{project.summary}</p>
      </div>

      <div className="entry__body">
        <div className="entry__block">
          <span className="entry__label">Learned</span>
          <ul className="entry__learned">
            {project.learned.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <div className="entry__block">
          <span className="entry__label">Concept</span>
          <p className="entry__concept">{project.concept}</p>
        </div>
        <div className="entry__block">
          <span className="entry__label">Growth</span>
          <p className="entry__growth">{project.growth}</p>
        </div>
        {project.limits && (
          <p className="entry__limits"><span className="entry__label">Limit</span> {project.limits}</p>
        )}
      </div>
    </article>
  );
}
