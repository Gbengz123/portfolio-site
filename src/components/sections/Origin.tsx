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
          writing HTML and CSS for the sake of it, and the software never let
          go.
        </p>
        <p className="chapter__body">
          What follows is more than a collection of projects; it is a record of
          my growth as a developer. Each project represents a stage in my
          journey, from building early websites that lacked visual polish to
          creating experiences that are both visually refined and functionally
          sound. Along the way, each challenge taught me something new and
          shaped how I approach the next one. I keep the earlier projects
          visible because they tell the full story—and show that the progress
          behind the later work was earned, not accidental.
        </p>
      </div>
    </section>
  );
}
