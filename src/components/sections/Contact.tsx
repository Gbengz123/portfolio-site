import { site } from "@/content/site";

export function Contact() {
  return (
    <footer id="contact" className="chapter chapter--rule colophon">
      <div className="colophon__top">
        <span className="kicker">Chapter 07 / Contact</span>
        <h2 className="colophon__title">Let's build something practical.</h2>
        <a className="colophon__mail" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <a className="colophon__mail" href={site.phoneHref}>
          {site.phone}
        </a>
        <div className="colophon__links">
          <a className="link" href="https://github.com/Gbengz123">
            GitHub
          </a>
          <a
            className="link"
            href="https://www.linkedin.com/in/daniel-olugbenga-56663a21b/"
          >
            LinkedIn
          </a>
          <a
            className="link"
            href="/Daniel_Olugbenga_CV.pdf"
            download="Daniel_Olugbenga_CV.pdf"
          >
            CV
          </a>
        </div>
      </div>
      <div className="colophon__base">
        <span className="mono">{site.name}</span>
        <span className="mono">{site.location}</span>
        <span className="mono">Next.js / Tailwind / Scroll Craft</span>
      </div>
    </footer>
  );
}
