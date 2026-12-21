import {
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiSqlite,
  SiSequelize,
  SiAxios,
  SiJavascript,
  SiCplusplus,
  SiReact,
  SiFastapi,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { Database } from "lucide-react";
import { VscVscode } from "react-icons/vsc";

export const stack = {
  Languages: [
    ["Python", SiPython, "https://docs.python.org/3/"],
    [
      "JavaScript",
      SiJavascript,
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    ],
    ["C++", SiCplusplus, "https://en.cppreference.com/w/cpp/"],
  ],
  "Web development": [
    ["Node.js", SiNodedotjs, "https://nodejs.org/"],
    ["Express", SiExpress, "https://expressjs.com/"],
    ["Axios", SiAxios, "https://axios-http.com/"],
    ["React", SiReact, "https://react.dev/"],
    ["FastAPI", SiFastapi, "https://fastapi.tiangolo.com/"],
  ],
  Databases: [
    [
      "SQL",
      Database,
      "https://www.postgresql.org/docs/current/tutorial-sql.html",
    ],
    ["PostgreSQL", SiPostgresql, "https://www.postgresql.org/"],
    ["SQLite", SiSqlite, "https://sqlite.org/"],
    ["Sequelize", SiSequelize, "https://sequelize.org/"],
  ],
  Tools: [
    ["Git", SiGit, "https://git-scm.com/"],
    ["GitHub", SiGithub, "https://github.com/"],
    ["VS Code", VscVscode, "https://code.visualstudio.com/"],
  ],
} as const;
