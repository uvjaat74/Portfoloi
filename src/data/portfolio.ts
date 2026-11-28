export interface Project {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PORTFOLIO_DATA = {
  name: "Yuvraj",
  role: "Backend Developer",
  availability: "Open to backend engineering roles & freelance API work",
  email: "yuvraj@example.com",
  github: "https://github.com/uvjaat74",
  headline: "Building reliable APIs, clean data models, and scalable backend systems.",
  about: [
    "I am a backend developer focused on designing predictable server-side architectures, structured REST APIs, and maintainable database schemas.",
    "My work centers on authentication flows, wallet and ticket workflows, request validation, and keeping services straightforward, documented, and dependable.",
  ],
  projects: [
    {
      title: "Ticket Platform",
      tagline: "RESTful ticketing, authentication & wallet backend",
      description:
        "Backend service built with Node.js, Express, and MongoDB featuring user authentication, ticket management, user wallet operations, and interactive Swagger API documentation.",
      highlights: [
        "JWT authentication & password hashing with bcrypt",
        "Ticket, auth, and wallet controllers with Mongoose models",
        "Interactive OpenAPI documentation via Swagger UI",
      ],
      stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcrypt", "Swagger"],
      githubUrl: "https://github.com/uvjaat74/ticketplatform.git",
      featured: true,
    },
  ] satisfies Project[],
  skills: [
    {
      category: "Languages & Runtime",
      items: ["Node.js", "JavaScript", "TypeScript", "Next.js"],
    },
    {
      category: "Backend & APIs",
      items: ["Express.js", "RESTful APIs", "JWT & bcrypt", "Swagger / OpenAPI"],
    },
    {
      category: "Databases & Tools",
      items: ["MongoDB", "Mongoose", "Git & GitHub", "Postman"],
    },
  ] satisfies SkillGroup[],
};
