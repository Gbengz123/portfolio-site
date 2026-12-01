import type { Project } from "./types";

const GH = "https://github.com/Gbengz123";

export const projects: Project[] = [
  {
    id: 0,
    stage: 1,
    name: "Admin Dashboard",
    short: "HTML / CSS",
    summary: "My first step from a blank page to a structured interface.",
    stack: ["HTML", "CSS"],
    detail:
      "An early administrative dashboard focused on page structure and layout. The original interface was basic and not fully responsive; its value was in learning to build a layout from scratch.",
    learned:
      "Flexbox, Grid, positioning, and arranging interface elements gave me the foundation for every interface that followed.",
    image: "/projects/admin-dashboard.png",
    repo: GH,
  },
  {
    id: 1,
    stage: 1,
    name: "Calculator Application",
    short: "JavaScript",
    summary: "Making an interface respond with logic, not just styles.",
    stack: ["HTML", "CSS", "JavaScript"],
    detail:
      "A practical introduction to programming through a calculator, connecting button interactions to application logic.",
    learned:
      "Variables, functions, conditional logic, and event handling turned static elements into an interactive application.",
    image: "/projects/calculator.png",
    repo: GH,
  },
  {
    id: 2,
    stage: 1,
    name: "Etch-a-Sketch",
    short: "DOM manipulation",
    summary: "Turning user interactions into something visual.",
    stack: ["HTML", "CSS", "JavaScript"],
    detail:
      "An interactive drawing project that explored how JavaScript creates and updates HTML elements in response to user actions.",
    learned:
      "DOM manipulation, dynamic elements, and event listeners built my understanding of interactive interfaces.",
    image: "/projects/etch-a-sketch.png",
    repo: GH,
  },
  {
    id: 3,
    stage: 1,
    name: "Weather Application",
    short: "APIs / Webpack",
    summary: "The first time my application reached beyond itself.",
    stack: ["HTML", "CSS", "JavaScript", "Webpack"],
    detail:
      "A weather application that moved beyond static interfaces to fetch and render external data using the Fetch API.",
    learned:
      "HTTP requests, asynchronous JavaScript, API responses, and Webpack introduced me to real-world data and application bundling.",
    image: "/projects/weather.png",
    repo: GH,
  },
  {
    id: 4,
    stage: 2,
    name: "CV Application",
    short: "React / Tailwind",
    summary: "A new mental model: state drives the interface.",
    stack: ["React", "Tailwind CSS"],
    detail:
      "My introduction to component-based development. Rather than updating the DOM directly, I learned to describe a UI with components, props, and state.",
    learned:
      "React hooks, reusable components, and declarative rendering changed how I organized frontend code.",
    image: "/projects/cv-application.png",
    repo: GH,
  },
  {
    id: 5,
    stage: 2,
    name: "Basic E-commerce Application",
    short: "State / Routing",
    summary: "Learning how a larger React application fits together.",
    stack: ["React", "Tailwind CSS", "React Router"],
    detail:
      "An e-commerce learning project using product data from a mock API, client-side rendering, and React Router for navigation.",
    learned:
      "useEffect for side effects and fetching, useContext for shared state, and useReducer for more complex state strengthened my application architecture.",
    image: "/projects/ecommerce.png",
    repo: GH,
  },
  {
    id: 6,
    stage: 2,
    name: "Dropbox Landing Page Clone",
    short: "TypeScript",
    summary: "Writing interfaces with a little more certainty.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP"],
    detail:
      "A landing-page recreation that introduced TypeScript into my React workflow, with a focus on type-safe frontend development and intentional motion.",
    learned:
      "Typed props, interfaces, and type definitions helped make my components more predictable and maintainable.",
    image: "/projects/dropbox.png",
    repo: GH,
  },
  {
    id: 7,
    stage: 3,
    name: "Personal Blog Application",
    short: "Full-stack",
    summary: "From building interfaces to engineering a complete application.",
    stack: [
      "React",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "TanStack Query",
      "JWT",
      "Tailwind CSS",
    ],
    detail:
      "A monolithic repository with a user-facing frontend, a backend REST API, and an admin frontend. I built Express CRUD endpoints, connected PostgreSQL through Prisma, organized reusable backend utilities, and validated incoming data with Zod. TanStack Query manages server state, caching, loading, and error states. Authentication was implemented with JWT; session-based authentication was studied for comparison, not implemented.",
    learned:
      "Connecting UI, server, validation, database, and authentication taught me to think across application boundaries and separate responsibilities.",
    feature:
      "My full-stack turning point: a reader frontend, admin interface, and REST API connected through a shared database and JWT authentication.",
    image: "/projects/blog.png",
    repo: GH,
  },
  {
    id: 8,
    stage: 4,
    name: "Next.js Dashboard",
    short: "Next.js",
    summary: "Understanding what happens before the browser takes over.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    detail:
      "A dashboard project for learning Next.js: server-side rendering, file-based routing, route handlers, streaming, hydration, and the relationship between server and client components.",
    learned:
      "Server rendering expanded my understanding of initial page loads and SEO beyond traditional client-side React applications.",
    feature:
      "Exploring a different rendering model through a dashboard: server and client components, streaming, routing, and hydration.",
    image: "/projects/next-dashboard.png",
    repo: GH,
  },
  {
    id: 9,
    stage: 4,
    name: "Architect Portfolio",
    short: "Next.js",
    summary: "Translating someone else's vision into a real website.",
    stack: ["Next.js", "Frontend development"],
    detail:
      "A portfolio website built for my brother, an architect. This was an opportunity to understand another person's requirements and translate them into a professional web experience.",
    learned:
      "Applying Next.js, structuring reusable frontend components, and designing around a real person's work brought a practical perspective to my learning.",
    feature:
      "A portfolio for my brother, an architect. A real-world exercise in understanding requirements and building a thoughtful presentation.",
    image: "/projects/architect.png",
    repo: GH,
    live: "https://architect-potfolio-alpha.vercel.app",
  },
  {
    id: 10,
    stage: 5,
    name: "Custom NMS Prototype",
    short: "Next.js / Telecom",
    summary: "Where software engineering meets my telecommunications roots.",
    stack: ["Next.js", "GPON domain knowledge", "Dashboard interfaces"],
    detail:
      "A custom Network Management System prototype intended to make GPON infrastructure monitoring, customer status tracking, and fault identification easier through a centralized dashboard. It explores how network-related information can be presented for operational visibility. This is a prototype, not a production-deployed NMS; no live network integrations are claimed.",
    learned:
      "Applying telecommunications domain knowledge to data-driven interfaces helped me connect operational needs with practical software design.",
    feature:
      "An exploration of centralized GPON monitoring interfaces, connecting my experience in network operations with software engineering.",
    image: "/projects/nms.png",
    repo: GH,
  },
];

export const featured = projects.filter((p) => p.feature);
export const byStage = (id: number) => projects.filter((p) => p.stage === id);