import { site } from "@/content/site";

export function Origin() {
  return (
    <section id="origin" className="chapter chapter--rule">
      <div className="chapter__head">
        <span className="kicker">Chapter 01 / Origin</span>
        <h2 className="chapter__title">
          It started with markup, and it kept going.
        </h2>
        <p className="chapter__lede">{site.statement}</p>
        <p className="chapter__body">
          My degree is in Telecommunications Engineering. I learned how signals
          travel, how networks are monitored, and how infrastructure fails at
          the worst possible moment. Somewhere in the middle of that I started
          writing HTML and CSS for the sake of it, and the software never let go.
        </p>
        <p className="chapter__body">
          What follows is not a list of technologies. It is the order in which
          the problems got harder, and what each one forced me to learn. The
          early projects stay visible because they are the evidence that the
          later ones were not luck.
        </p>
      </div>
    </section>
  );
}