/**
 * Skills data, grouped as on Daniel's CV (June 2026 version).
 * `note` says what a technology IS (factual), never how proficient I am.
 * Edit freely: add, remove or move items here and the section updates.
 */
export interface SkillItem {
  name: string;
  note: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: readonly SkillItem[];
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend development",
    summary: "The part of an application people see and use.",
    items: [
      { name: "React", note: "Component-based user interfaces" },
      { name: "Next.js", note: "React framework for full-stack web apps" },
      { name: "JavaScript (ES6+)", note: "Interactivity and logic in the browser" },
      { name: "TypeScript", note: "JavaScript with static types" },
      { name: "HTML5", note: "Structure and semantics of web pages" },
      { name: "CSS3", note: "Layout, styling and responsive design" },
      { name: "Context API", note: "Sharing state across React components" },
    ],
  },
  {
    id: "ui",
    title: "UI development",
    summary: "Building interfaces that are responsive, reusable, and interactive.",
    items: [
      { name: "Tailwind CSS", note: "Utility-first styling" },
      { name: "Responsive Web Design", note: "Layouts that adapt to any screen size" },
      { name: "Reusable Components", note: "Interfaces built from small, shared pieces" },
      { name: "Motion", note: "Animation library for React" },
      { name: "dnd-kit", note: "Drag-and-drop toolkit for React" },
    ],
  },
  {
    id: "api",
    title: "API integration",
    summary: "How the frontend talks to the backend.",
    items: [
      { name: "REST APIs", note: "Structured HTTP endpoints between layers" },
      { name: "Axios", note: "HTTP client for API requests" },
      { name: "Fetch API", note: "Built-in browser API for HTTP requests" },
      { name: "JWT Authentication", note: "Token-based sign-in for API requests" },
      { name: "Axios Interceptors", note: "Attach tokens and handle responses in one place" },
      { name: "Role-Based Access", note: "Permissions that depend on a user's role" },
    ],
  },
  {
    id: "backend",
    title: "Backend fundamentals",
    summary: "The server-side logic behind the interface.",
    items: [
      { name: "Node.js", note: "JavaScript runtime for server-side code" },
      { name: "Express.js", note: "Web framework for routes and middleware" },
      { name: "Authentication and Authorization", note: "Verifying who a user is and what they can do" },
      { name: "bcrypt", note: "Password hashing" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    summary: "How data is stored and queried.",
    items: [
      { name: "MySQL", note: "Relational database for structured data" },
      { name: "SQL", note: "Language for querying and changing relational data" },
    ],
  },
  {
    id: "tools",
    title: "Development tools",
    summary: "How I keep my work tracked, built, and deployed.",
    items: [
      { name: "Git", note: "Version control for tracking changes" },
      { name: "GitHub", note: "Hosting repositories and collaborating" },
      { name: "Vite", note: "Fast build tool and development server" },
      { name: "npm", note: "Package manager for JavaScript" },
      { name: "Vercel", note: "Platform for deploying web apps" },
    ],
  },
];
