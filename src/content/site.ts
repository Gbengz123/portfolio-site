export const site = {
  name: "Daniel Olugbenga",
  title: "Software Engineer",
  position: "Frontend and Full-Stack Developer",
  intro:
    "I build practical software. I started with HTML and CSS, moved through React and TypeScript, and ended up comfortable on both sides of an API.",
  statement:
    "Telecommunications Engineering taught me how networks behave. Software taught me how to build something that uses them.",
  location: "Abuja, Nigeria",
  email: "danielgebga11@gmail.com",
  phone: "+234 812 031 3446",
  phoneHref: "tel:+2348120313446",
  links: [
    { label: "GitHub", href: "https://github.com/Gbengz123" },
    { label: "LinkedIn", href: "#" },
    { label: "CV", href: "/Daniel_Olugbenga_CV.pdf", download: true },
  ],
  cta: "Get in touch",
} as const;

export const nav = [
  { id: "origin", label: "Origin" },
  { id: "journey", label: "Engineering journey" },
  { id: "featured", label: "Featured work" },
  { id: "craft", label: "Technical skills" },
  { id: "field", label: "Experience" },
  { id: "record", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;