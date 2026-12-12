/**
 * Experience, education and learning journey, matching Daniel's CV.
 * Only facts supplied by Daniel are included: no certificates are claimed for
 * Evangadi Tech or Geez Sec, and the internships have durations but no dates.
 */
export interface Education {
  institution: string;
  program: string;
  started: string;
  status: string;
}

export interface JourneyEntry {
  id: string;
  organisation: string;
  title: string;
  /** Short label for the left meta column, e.g. a period. */
  when: string;
  kind: string;
  summary?: string;
  /** Short bullet points (used for internships). */
  points?: readonly string[];
  listLabel?: string;
  list?: readonly string[];
}

export const EDUCATION: Education = {
  institution: "Addis Ababa University",
  program: "Information Systems",
  started: "2023",
  status: "Undergraduate",
};

export const EXPERIENCE: readonly JourneyEntry[] = [
  {
    id: "ehud",
    organisation: "Ehud AI Studio",
    title: "Frontend Engineering Intern",
    when: "3 months",
    kind: "Internship",
    points: [
      "Developing UIs for creative tools and dashboards with React, Next.js, TypeScript, and Tailwind CSS.",
      "Using Git and taking part in code reviews, with mentorship from a senior engineer and the CTO.",
    ],
  },
  {
    id: "rnd",
    organisation: "R & D Group",
    title: "Software Development Intern",
    when: "2 months",
    kind: "Internship",
    points: [
      "Supported a team-led rebuild of a PHP learning management system in React, Node.js, Express.js, and MySQL, contributing frontend UI work, components, database tasks, and manual testing.",
      "Completed an individual assignment: HireHub, a full-stack job and internship platform with applications, employer and admin dashboards, and AI-assisted CV-to-job matching.",
    ],
  },
];

/** Training and credentials, newest first. */
export const JOURNEY: readonly JourneyEntry[] = [
  {
    id: "datascience",
    organisation: "Udacity",
    title: "Data Science Fundamentals Nanodegree",
    when: "Completed October 23, 2026",
    kind: "Completed credential",
    summary: "Completed the Data Science Fundamentals Nanodegree on Udacity in October 2026.",
  },
  {
    id: "evangadi",
    organisation: "Evangadi Tech",
    title: "Full-Stack Web Application Development Bootcamp",
    when: "November 2024 – April 2025",
    kind: "Bootcamp",
    summary:
      "A bootcamp where I learned web development through hands-on projects, working with both frontend and backend technologies.",
    listLabel: "Projects built",
    list: [
      "E-commerce application",
      "Netflix-inspired application",
      "Auto garage management application",
    ],
  },
  {
    id: "udacity",
    organisation: "Udacity",
    title: "Accenture Programming Fundamentals Nanodegree",
    when: "Completed November 8, 2024",
    kind: "Completed credential",
    summary:
      "Completed this Nanodegree in November 2024, adding structured programming fundamentals alongside my hands-on projects.",
  },
  {
    id: "geezsec",
    organisation: "Geez Sec",
    title: "Cybersecurity and Ethical Hacking Training",
    when: "January – February 2024",
    kind: "Short training",
    summary:
      "A short training period with exposure to the fundamentals of ethical hacking and the skills around it.",
    listLabel: "Exposure to",
    list: [
      "Ethical hacking fundamentals",
      "Linux",
      "Python",
      "Bash",
      "Networking",
      "Reconnaissance",
      "Scanning",
    ],
  },
];
