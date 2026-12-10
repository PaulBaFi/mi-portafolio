export type TechnologyCategory =
  | "development"
  | "design"
  | "infrastructure"
  | "analytics"
  | "management";

export interface Technology {
  name: string;
  icon: string;
  color: string;
  category: TechnologyCategory;
}

export const technologies: Technology[] = [
  // Desarrollo web
  {
    name: "HTML5",
    icon: "html5",
    color: "#E34F26",
    category: "development",
  },
  {
    name: "CSS3",
    icon: "css3",
    color: "#1572B6",
    category: "development",
  },
  {
    name: "JavaScript",
    icon: "javascript",
    color: "#F7DF1E",
    category: "development",
  },
  {
    name: "TypeScript",
    icon: "typescript",
    color: "#3178C6",
    category: "development",
  },
  {
    name: "Astro",
    icon: "astro",
    color: "#FF5D01",
    category: "development",
  },
  {
    name: "React",
    icon: "react",
    color: "#61DAFB",
    category: "development",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss",
    color: "#06B6D4",
    category: "development",
  },
  {
    name: "Node.js",
    icon: "nodejs",
    color: "#339933",
    category: "development",
  },
  {
    name: "VS Code",
    icon: "vscode",
    color: "#007ACC",
    category: "development",
  },

  // Diseño UI/UX
  {
    name: "Figma",
    icon: "figma",
    color: "#A259FF",
    category: "design",
  },
  {
    name: "Photoshop",
    icon: "photoshop",
    color: "#31A8FF",
    category: "design",
  },
  {
    name: "Illustrator",
    icon: "illustrator",
    color: "#FF9A00",
    category: "design",
  },
  {
    name: "Canva",
    icon: "canva",
    color: "#00C4CC",
    category: "design",
  },

  // Backend e infraestructura
  {
    name: "Supabase",
    icon: "supabase",
    color: "#3ECF8E",
    category: "infrastructure",
  },
  {
    name: "PostgreSQL",
    icon: "postgresql",
    color: "#4169E1",
    category: "infrastructure",
  },
  {
    name: "Docker",
    icon: "docker",
    color: "#2496ED",
    category: "infrastructure",
  },
  {
    name: "Git",
    icon: "git",
    color: "#F05032",
    category: "infrastructure",
  },
  {
    name: "GitHub",
    icon: "github",
    color: "var(--color-ink)",
    category: "infrastructure",
  },
  {
    name: "Vercel",
    icon: "vercel",
    color: "var(--color-ink)",
    category: "infrastructure",
  },

  // Análisis de datos y Business Intelligence
  {
    name: "Power BI",
    icon: "power-bi",
    color: "#F2C811",
    category: "analytics",
  },
  {
    name: "Microsoft Excel",
    icon: "excel",
    color: "#217346",
    category: "analytics",
  },

  // Gestión y productividad
  {
    name: "Microsoft Word",
    icon: "word",
    color: "#185ABD",
    category: "management",
  },
  {
    name: "PowerPoint",
    icon: "powerpoint",
    color: "#D24726",
    category: "management",
  },
  {
    name: "Notion",
    icon: "notion",
    color: "var(--color-ink)",
    category: "management",
  },
];

export const technologyCategories = [
  {
    id: "all",
    label: "Todas",
  },
  {
    id: "development",
    label: "Desarrollo web",
  },
  {
    id: "design",
    label: "Diseño UI/UX",
  },
  {
    id: "infrastructure",
    label: "Infraestructura",
  },
  {
    id: "analytics",
    label: "Análisis de datos",
  },
  {
    id: "management",
    label: "Gestión y productividad",
  },
] as const;
