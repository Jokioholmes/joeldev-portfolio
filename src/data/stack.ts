import {
  siDocker, siFigma, siFlutter, siGit, siGithubactions, siLaravel, siMariadb, siMysql,
  siNestjs, siPhp, siPostgresql, siPython, siReact, siRust,
} from "simple-icons";

export type Tool = { name: string; path: string; color: string };
export type ToolGroup = { title: string; tools: Tool[] };

// SQL est un langage sans logo officiel : une icône de base de données le représente.
const databasePath =
  "M12 1C6.5 1 2 2.6 2 4.5S6.5 8 12 8s10-1.6 10-3.5S17.5 1 12 1zM2 7v5c0 1.9 4.500 3.500 10 3.500S22 13.900 22 12V7c-2 1.700-5.800 2.700-10 2.700S4 8.700 2 7zm0 7.500v5C2 21.400 6.500 23 12 23s10-1.600 10-3.500v-5c-2 1.700-5.800 2.700-10 2.700S4 16.200 2 14.500z";

// Couleur officielle de la marque, sauf si elle est illisible sur fond sombre.
const tool = (name: string, icon: { path: string; hex?: string }, color = `#${icon.hex}`): Tool =>
  ({ name, path: icon.path, color });

export const stack: ToolGroup[] = [
  {
    title: "Langages et frameworks",
    tools: [tool("PHP", siPhp), tool("Laravel", siLaravel), tool("Python", siPython), tool("Rust", siRust, "#F2F0E9"),
      tool("NestJS", siNestjs), tool("React", siReact), tool("Flutter", siFlutter, "#54C5F8")],
  },
  {
    title: "Données",
    tools: [tool("SQL", { path: databasePath }, "#F2B134"), tool("PostgreSQL", siPostgresql), tool("MySQL", siMysql), tool("MariaDB", siMariadb, "#C0765A")],
  },
  {
    title: "Outils",
    tools: [tool("Git", siGit), tool("GitHub Actions", siGithubactions), tool("Docker", siDocker), tool("Figma", siFigma)],
  },
];
