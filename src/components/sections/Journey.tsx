import { stages } from "@/content/stages";
import { byStage } from "@/content/projects";
import { ProjectShot } from "../ProjectShot";
import { ArrowUpRight } from "lucide-react";

export function Journey() {
  return (
    <section id="journey" className="chapter chapter--rule">
      <div className="chapter__head">
        <span className="kicker">Chapter 02 / Engineering journey</span>
        <h2 className="chapter__title">Where it started.</h2>
        <p className="chapter__lede">
          The early projects remain visible by design. Each one marks a stage of
          growth, beginning where the previous one left off and pushing beyond
          its limitations. Together, they trace the progression of my skills,
          while the more substantial builds take centre stage in the featured
          work below.
        </p>
      </div>

      <div className="stages">
        {stages
          .filter((s) => s.id <= 2)
          .map((stage) => {
            const items = byStage(stage.id);
            return (
              <section
                key={stage.id}
                id={`stage-${stage.id}`}
                className="stage"
              >
                <header className="stage__head">
                  <div className="stage__meta">
                    <span className="stage__num mono">
                      {String(stage.id).padStart(2, "0")}
                    </span>
                    <span className="stage__tag mono">{stage.tag}</span>
                  </div>
                  <h3 className="stage__title">{stage.title}</h3>
                  <p className="stage__summary">{stage.description}</p>
                </header>

                <div className="stage__entries">
                  {items.map((p) => (
                    <article key={p.id} className="entry">
                      <div className="entry__shot">
                        <ProjectShot
                          src={p.image}
                          alt={`${p.name} screenshot`}
                          label={p.name}
                          ratio="16 / 10"
                        />
                      </div>
                      <div className="entry__body">
                        <div className="entry__top">
                          <h4 className="entry__name">{p.name}</h4>
                          <span className="entry__short mono">{p.short}</span>
                        </div>
                        <p className="entry__summary">{p.summary}</p>
                        <ul className="entry__stack" aria-label="Technologies">
                          {p.stack.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      <p className="entry__detail">{p.detail}</p>
                      <p className="entry__learned">
                        <span className="entry__label">Learned</span>
                        {p.learned}
                      </p>
                        <div className="entry__links">
                          {p.repo && (
                            <a className="entry__link" href={p.repo}>
                              Repository{" "}
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                          )}
                          {p.live && (
                            <a
                              className="entry__link entry__link--live"
                              href={p.live}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Preview{" "}
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
      </div>
    </section>
  );
}
