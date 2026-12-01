import type { Project } from "./types";

const GH = "https://github.com/Gbengz123";

export const projects: Project[] = [
  {
    id: 0,
    stage: 1,
    name: "Admin Dashboard",
    short: "HTML / CSS",
    summary:
      "My first attempt at turning a blank page into a structured interface.",
    stack: ["HTML", "CSS"],
    detail:
      "An early administrative dashboard built from scratch, focusing on page structure, layout, and arranging interface elements. The initial design was basic and had limited responsiveness.",
    learned: "Flexbox, Grid, positioning, and page layout.",
    image: "/projects/admin-dashboard.png",
    repo: GH,
  },
  {
    id: 1,
    stage: 1,
    name: "Calculator Application",
    short: "JavaScript",
    summary: "Making interfaces respond to logic, not just user input.",
    stack: ["HTML", "CSS", "JavaScript"],
    detail:
      "A calculator application that connected user interactions to JavaScript logic, introducing programming concepts through a practical interface.",
    learned: "Variables, functions, conditionals, and event handling.",
    image: "/projects/calculator.png",
    repo: GH,
  },
  {
    id: 2,
    stage: 1,
    name: "Etch-a-Sketch",
    short: "DOM Manipulation",
    summary: "Turning user interactions into dynamic visual experiences.",
    stack: ["HTML", "CSS", "JavaScript"],
    detail:
      "An interactive drawing application that used JavaScript to create and update page elements in response to user actions.",
    learned: "DOM manipulation, dynamic elements, and event listeners.",
    image: "/projects/etch-a-sketch.png",
    repo: GH,
  },
  {
    id: 3,
    stage: 1,
    name: "Weather Application",
    short: "APIs / Webpack",
    summary: "Taking my applications beyond static, locally defined content.",
    stack: ["HTML", "CSS", "JavaScript", "Webpack"],
    detail:
      "A weather application that retrieves and displays external data through the Fetch API, introducing asynchronous operations and a more modular development workflow.",
    learned: "Fetch API, asynchronous JavaScript, and Webpack.",
    image: "/projects/weather.png",
    repo: GH,
  },
  {
    id: 4,
    stage: 2,
    name: "CV Application",
    short: "React / Tailwind",
    summary: "A new mental model: letting state drive the interface.",
    stack: ["React", "Tailwind CSS"],
    detail:
      "My introduction to component-based development, replacing direct DOM updates with reusable components and declarative rendering driven by props and state.",
    learned: "React components, props, state, and hooks.",
    image: "/projects/cv-application.png",
    repo: GH,
    live: "https://cv-app-blond-chi.vercel.app",
  },
  {
    id: 5,
    stage: 2,
    name: "Basic E-commerce Application",
    short: "State / Routing",
    summary:
      "Understanding how multiple parts of a React application work together.",
    stack: ["React", "Tailwind CSS", "React Router"],
    detail:
      "An e-commerce application that retrieves product data from a mock API and uses React Router for navigation and shared state for application-wide interactions.",
    learned: "API fetching, React Router, Context API, and useReducer.",
    image: "/projects/ecommerce.png",
    repo: GH,
    live: "https://basic-ecommerce-site-woad.vercel.app",
  },
  {
    id: 6,
    stage: 2,
    name: "Dropbox Landing Page Clone",
    short: "TypeScript",
    summary:
      "Bringing stronger structure and intentional motion to frontend development.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP"],
    detail:
      "A recreation of the Dropbox landing page, combining TypeScript with React to build a structured interface and using Framer Motion and GSAP for transitions and animated interactions.",
    learned: "TypeScript, typed props, interfaces, and animation libraries.",
    image: "/projects/dropbox.png",
    repo: GH,
    live: "https://dropbox-clone-pearl.vercel.app",
  },

  {
    id: 7,
    stage: 3,
    name: "Personal Blog Application",
    short: "Full-stack",
    summary:
      "Moving from building interfaces to engineering complete applications.",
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
      "A full-stack blogging platform structured around a public-facing application, an administrative interface, and an Express REST API. The backend provides CRUD endpoints, connects to PostgreSQL through Prisma, and validates incoming data with Zod. TanStack Query handles server state, caching, and request states, while JWT provides authentication. Session-based authentication was explored for comparison but not implemented.",
    learned:
      "API design, database integration, validation, authentication, and application architecture.",
    feature:
      "A complete application connecting a reader experience, administrative interface, REST API, and shared database through a unified architecture.",
    image: "/projects/blog.png",
    image2: "/projects/blog_2.png",
    repo: GH,
    live: "https://personal-blog-user-frontend.vercel.app/",
  },
  {
    id: 8,
    stage: 4,
    name: "Next.js Dashboard",
    short: "Next.js",
    summary:
      "Understanding the application lifecycle beyond client-side rendering.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    detail:
      "A dashboard application built to explore Next.js and its rendering architecture. It applies file-based routing, route handlers, server and client components, server-side rendering, streaming, and hydration to understand how the framework handles application rendering across the server and browser.",
    learned:
      "Server and client components, SSR, routing, streaming, and hydration.",
    feature:
      "Exploring how modern web applications distribute rendering and application logic between the server and the browser.",
    image: "/projects/next-dashboard.png",
    repo: GH,
  },
  {
    id: 9,
    stage: 4,
    name: "Architect Portfolio",
    short: "Next.js",
    summary: "Turning a real person's vision into a finished web experience.",
    stack: ["Next.js", "React", "Frontend development"],
    detail:
      "A portfolio website built for my brother, an architect. The project involved translating his professional identity and presentation needs into a structured website, bringing together layout, content, and frontend implementation.",
    learned:
      "Requirement interpretation, component structure, and designing around a real client's needs.",
    feature:
      "A professional portfolio built for an architect, translating a real-world brief into a digital presentation of his work.",
    image: "/projects/architect.png",
    repo: GH,
    live: "https://architect-potfolio-alpha.vercel.app",
  },
  {
    id: 10,
    stage: 5,
    name: "Custom NMS Prototype",
    short: "Next.js / Telecom",
    summary:
      "Bringing my telecommunications background into software engineering.",
    stack: ["Next.js", "GPON domain knowledge", "Dashboard interfaces"],
    detail:
      "A custom Network Management System prototype exploring how GPON infrastructure and customer status information can be presented through a centralized dashboard. Informed by my exposure to network operations, the concept focuses on improving operational visibility, tracking customer status, and making fault identification easier. This remains a prototype; live network integration and production deployment are not claimed.",
    learned:
      "GPON operations, domain-driven problem solving, and data-driven interface design.",
    feature:
      "A software engineering project rooted in telecommunications, exploring more accessible ways to monitor GPON infrastructure and customer connectivity.",
    image: "/projects/nms.png",
    liveNote: "Live link unavailable",
  },
];

export const featured = projects.filter((p) => p.feature);
export const byStage = (id: number) => projects.filter((p) => p.stage === id);
