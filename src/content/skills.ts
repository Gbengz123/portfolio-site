export type SkillGroup = {
  label: string;
  note: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    note: "The main line of work.",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    label: "Motion",
    note: "Learned in the Dropbox rebuild.",
    items: ["Framer Motion", "GSAP"],
  },
  {
    label: "Backend",
    note: "Express and the REST boundary.",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    label: "Data",
    note: "Relational storage and access.",
    items: ["PostgreSQL", "Prisma"],
  },
  {
    label: "Data handling",
    note: "Validation and server state.",
    items: ["TanStack Query", "Zod"],
  },
  {
    label: "Tooling",
    note: "Day to day.",
    items: ["Git", "GitHub", "Webpack"],
  },
];