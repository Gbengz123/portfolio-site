import type { Stage } from "./types";

export const stages: Stage[] = [
  {
    id: 1,
    title: "Understanding the web",
    description:
      "Learning the fundamentals of the web, from structuring content to bringing pages to life with code.",
    tag: "HTML → CSS → JavaScript",
    short: "Foundations",
  },
  {
    id: 2,
    title: "Thinking in components",
    description:
      "Moving beyond direct DOM manipulation to building reusable interfaces with structured, predictable state.",
    tag: "React → TypeScript",
    short: "Components",
  },
  {
    id: 3,
    title: "Connecting the full stack",
    description:
      "Extending beyond the interface to work with APIs, databases, authentication, and the flow of data between systems.",
    tag: "Frontend ↔ Backend",
    short: "Full stack",
  },
  {
    id: 4,
    title: "Building beyond the client",
    description:
      "Exploring server-side rendering, routing, and the capabilities of a modern full-stack framework through practical applications.",
    tag: "Next.js",
    short: "Next.js",
  },
  {
    id: 5,
    title: "Engineering with purpose",
    description:
      "Bringing software engineering and telecommunications together to solve problems beyond the screen.",
    tag: "Software × Telecom",
    short: "Systems",
  },
];