export type Experience = {
  title: string;
  category: "Education" | "Work" | "Programs";
  organization?: string;
  location?: string;
  period: string;
  current?: boolean;
  logo?: string;
  bullets: [string, string?, string?];
  technologies?: string[];
  journalUrl?: string;
};

export const experience: Experience[] = [
  {
    title: "A.S. in Computer Science",
    organization: "Borough of Manhattan Community College, CUNY",
    category: "Education",
    journalUrl: "/journal/starting-a-journal",
    current: true,
    period: "Aug 2024 – Present",
    location: "New York, NY",
    bullets: [
      "I expect to graduate in June 2027 and plan to transfer to City College.",
      "My coursework includes Data Structures, Discrete Structures, Software Development, and Linear Algebra.",
    ],
  },
  {
    title: "Software Engineering Resident",
    organization: "NYC Tech Talent Pipeline",
    category: "Programs",
    journalUrl: "/journal/recall",
    period: "Jun 2026 – Aug 2026",
    location: "New York, NY",
    bullets: [
      "Built three full-stack capstones in teams of two to four developers: PollFinder, DevAsk, and Recall.",
      "Helped divide responsibilities during the six-week capstone cycle and reviewed teammates’ pull requests.",
      "Paired with teammates to debug API integrations and resolve merge conflicts. We met every required milestone on schedule.",
    ],
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Git"],
  },
  {
    title: "Personal Care Assistant",
    organization: "White Glove Community Care",
    category: "Work",
    location: "Bronx, NY",
    period: "Apr 2019 – Jun 2025",
    bullets: [
      "Provided one-on-one support to long-term patients for six years, following individual care plans and helping with daily routines.",
      "Kept families and healthcare professionals in touch as patients’ needs changed.",
    ],
  },
];
