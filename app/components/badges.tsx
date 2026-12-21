import {
  SiPython,
  SiJavascript,
  SiCplusplus,
  SiReact,
  SiFastapi,
  SiGit,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiSqlite,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiGooglegemini,
  SiSequelize,
} from "react-icons/si";
import { Code2, AudioLines } from "lucide-react";
import type { IconType } from "react-icons";

const icons: Record<string, IconType> = {
  "C++": SiCplusplus,
  React: SiReact,
  Sequelize: SiSequelize,
  Python: SiPython,
  FastAPI: SiFastapi,
  JavaScript: SiJavascript,
  Git: SiGit,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  PostgreSQL: SiPostgresql,
  SQLite: SiSqlite,
  TypeScript: SiTypescript,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  Gemini: SiGooglegemini,
};

export function Badges({ names }: { names: string[] }) {
  return (
    <ul className="badges">
      {names.map((name) => {
        const Icon = icons[name] ?? (name === "Whisper" ? AudioLines : Code2);
        return (
          <li key={name}>
            <Icon aria-hidden size={14} />
            {name}
          </li>
        );
      })}
    </ul>
  );
}
