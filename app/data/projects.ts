export const github = "https://github.com/YeffryF";

export type Project = {
  name: string;
  description: string;
  category: "Full Stack" | "AI" | "Backend" | "Other";
  technologies: string[];
  image: string;
  alt: string;
  repo: string;
  demo?: string;
  featured?: boolean;
  inProgress?: boolean;
};

// Place preview files in public/projects. The order here sets the display order.
export const projects: Project[] = [
  {
    name: "Bridge",
    category: "AI",
    featured: true,
    description:
      "I built Bridge for a Spanish-speaking family member. It translates spoken English and Spanish so two people can talk using one phone.",
    technologies: ["React", "FastAPI", "Python", "Whisper"],
    image: "bridge.png",
    alt: "Bridge’s Spanish interface with a language selector and microphone",
    repo: "Bridge",
    demo: "https://bridge-kgco.onrender.com/",
  },
  {
    name: "Recall",
    category: "Full Stack",
    featured: true,
    description:
      "On a team of four, I connected audio recording to Whisper transcription and built a Gemini workflow that turns notes into flashcards. In my tests, a deck took under 30 seconds to create instead of 5–10 minutes.",
    technologies: ["React", "Express", "PostgreSQL", "Gemini", "Groq"],
    image: "recall.png",
    alt: "Recall’s library of example computer science notes",
    repo: "Recall-",
  },
  {
    name: "DevAsk",
    category: "Full Stack",
    description:
      "I designed the database relationships for 400+ questions and 1,000+ answers. I also built React forms that show new answers without reloading the page.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Sequelize"],
    image: "devask.svg",
    alt: "Illustration of a developer question and answer thread",
    repo: "DevAsk",
  },
  {
    name: "Recipes API",
    category: "Backend",
    description:
      "I practiced building REST endpoints with a collection of recipes and reviews. The API lets you add, update, and delete recipes.",
    technologies: ["JavaScript", "Express", "Node.js"],
    image: "recipes.svg",
    alt: "Example JSON response for a recipe request",
    repo: "Recipes-API",
  },
  {
    name: "PulseCLI",
    category: "Other",
    description:
      "I replaced a spreadsheet with a C++ tool that queries 2,000+ entries in SQLite. I used rolling averages and Pearson correlation to explore how sleep and stress relate to energy levels.",
    technologies: ["C++", "SQLite"],
    image: "pulse.svg",
    alt: "Illustration of weekly energy and sleep trends",
    repo: "PulseCLI",
  },
];
