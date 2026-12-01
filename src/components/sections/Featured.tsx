import { featured } from "@/content/projects";
import { ProjectShot } from "../ProjectShot";
import { ClientServer } from "../peak/ClientServer";
import { ArrowUpRight, Code2 } from "lucide-react";

const PEAK = 7;

export function Featured() {
  return (
    <section id="featured" className="chapter chapter--rule">
      <div className="chapter__head">
        <span className="kicker">Chapter 03 / Featured work</span>
        <h2 className="chapter__title">Four projects that moved me forward.</h2>
        <p className="chapter__lede">
          More substantial builds that brought together the skills, concepts,
          and experience developed along the way.
        </p>
      </div>

      <div className="features">
        {featured.map((p, i) => {
          const isPeak = p.id === PEAK;
          return (
            <article
              key={p.id}
              className={`feature${isPeak ? " feature--peak" : ""}${
                i % 2 === 1 ? " feature--flip" : ""
              }`}
            >
              <div className="feature__media">
                <ProjectShot
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  label={p.name}
                  ratio="16 / 10"
                />
                {p.image2 && (
                  <div className="feature__mediaSecond">
                    <ProjectShot
                      src={p.image2}
                      alt={`${p.name} screenshot 2`}
                      label={p.name}
                      ratio="16 / 10"
                    />
                  </div>
                )}
              </div>

              <div className="feature__main">
                <div className="feature__meta">
                  <span className="mono feature__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mono feature__short">{p.short}</span>
                  {isPeak && (
                    <span className="feature__peak">the two halves meet</span>
                  )}
                </div>

                <h3 className="feature__name">{p.name}</h3>
                <p className="feature__summary">{p.feature ?? p.summary}</p>

                {isPeak && <ClientServer />}

                <p className="feature__detail">{p.detail}</p>

                <ul className="feature__stack" aria-label="Technologies">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>

                <div className="feature__links">
                  {p.repo && (
                    <a className="btn" href={p.repo}>
                      <Code2 size={14} aria-hidden="true" /> Repository
                    </a>
                  )}
                  {p.live ? (
                    <a className="btn btn--solid" href={p.live}>
                      Live site <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="btn btn--ghost" aria-disabled="true">
                      {p.liveNote ?? "Live link coming"}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
