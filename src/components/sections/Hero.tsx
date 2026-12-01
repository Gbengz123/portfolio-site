import { site } from "@/content/site";
import { RevealLines, Line } from "../Reveal";

export function Hero() {
  return (
    <section className="hero" id="top">
      <RevealLines>
        <div className="hero__grid">
          <Line>
            <div className="hero__meta">
              <span className="hero__role">{site.position}</span>
              <span className="hero__role">{site.location}</span>
            </div>
          </Line>
          <Line>
            <h1 className="hero__name">{site.name}</h1>
          </Line>
          <Line>
            <p className="hero__intro">{site.intro}</p>
          </Line>
          <Line>
            <div className="hero__links">
              <a className="link" href={`mailto:${site.email}`}>
                {site.cta}
              </a>
              {site.links.map((l) => (
                <a
                  key={l.label}
                  className="link"
                  href={l.href}
                  {...("download" in l && l.download
                    ? { download: "Daniel_Olugbenga_CV.pdf" }
                    : {})}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </Line>
          <Line>
            <p className="hero__statement">{site.statement}</p>
          </Line>
        </div>
      </RevealLines>
    </section>
  );
}