import type { Stage } from "./types";

export const stages: Stage[] = [
  {
    id: 1,
    title: "Understanding the web",
    description:
      "Learning the building blocks. Making things work, one element at a time.",
    tag: "HTML → CSS → JavaScript",
    short: "Markup",
  },
  {
    id: 2,
    title: "Thinking in components",
    description:
      "From direct DOM updates to reusable interfaces and predictable state.",
    tag: "React → TypeScript",
    short: "Components",
  },
  {
    id: 3,
    title: "Connecting the full stack",
    description:
      "Building beyond the interface. Bringing data, APIs, and authentication together.",
    tag: "Frontend ↔ Backend",
    short: "Full stack",
  },
  {
    id: 4,
    title: "Beyond the browser",
    description:
      "Exploring server rendering, then putting a modern framework to practical use.",
    tag: "Next.js",
    short: "Next.js",
  },
  {
    id: 5,
    title: "Engineering with purpose",
    description:
      "Bringing my telecommunications background into the software I build.",
    tag: "Software × Telecom",
    short: "System",
  },
];