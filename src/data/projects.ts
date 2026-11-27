export interface Project {
  id: string;
  num: string;
  shortName: string;
  title: string;
  category: string;
  tech: string[];
  description: string;
  image: string;
  live: string;
  glowColor: string;
  accentBg: string;
}

export const projects: Project[] = [
  {
    id: "01",
    num: "01",
    shortName: "Portfolio",
    title: "Personal Portfolio",
    category: "Portfolio Website",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    description: "A modern, high-performance portfolio website showcasing work, skills, and services with premium UI/UX, 3D interactive components, and smooth animations.",
    image: "/assets/project-01.jpg",
    live: "https://devendhargopagoni.netlify.app/",
    glowColor: "rgba(239, 68, 68, 0.25)",
    accentBg: "from-red-600/30 via-orange-600/10 to-transparent"
  },
  {
    id: "02",
    num: "02",
    shortName: "NoMoreDMS",
    title: "NoMoreDMS",
    category: "SaaS Platform",
    tech: ["React", "Next.js", "Node.js", "Supabase"],
    description: "Platform designed to eliminate unnecessary direct messages by giving creators and professionals a single place to share resources, links, and digital products.",
    image: "/assets/project-02.jpg",
    live: "https://nomoredms.vercel.app/",
    glowColor: "rgba(59, 130, 246, 0.25)",
    accentBg: "from-blue-600/30 via-cyan-600/10 to-transparent"
  },
  {
    id: "03",
    num: "03",
    shortName: "EduCalc",
    title: "EduCalc",
    category: "Educational Platform",
    tech: ["React", "Next.js", "TypeScript"],
    description: "An educational web platform helping students access academic calculation tools and learning utilities through a clean and responsive interface.",
    image: "/assets/project-03.jpg",
    live: "https://educalc-expert0509.vercel.app/",
    glowColor: "rgba(16, 185, 129, 0.25)",
    accentBg: "from-emerald-600/30 via-teal-600/10 to-transparent"
  },
  {
    id: "04",
    num: "04",
    shortName: "PostLearn",
    title: "PostLearn",
    category: "Learning Platform",
    tech: ["React", "Next.js", "Tailwind CSS"],
    description: "A modern learning platform focused on delivering educational content through an intuitive and engaging user layout.",
    image: "/assets/project-04.jpg",
    live: "https://postlearn-lake.vercel.app/",
    glowColor: "rgba(245, 158, 11, 0.25)",
    accentBg: "from-amber-600/30 via-yellow-600/10 to-transparent"
  },
  {
    id: "05",
    num: "05",
    shortName: "Cozy Cafe",
    title: "Cozy Cafe Website",
    category: "Food & Hospitality",
    tech: ["React", "HTML5", "CSS3"],
    description: "Bespoke cafe website featuring online menus, ambiance galleries, and table reservation flows.",
    image: "/assets/project-07.jpg",
    live: "https://cozy-cafa1.netlify.app/",
    glowColor: "rgba(234, 179, 8, 0.25)",
    accentBg: "from-yellow-600/30 via-amber-600/10 to-transparent"
  },
  {
    id: "06",
    num: "06",
    shortName: "M. Akshith",
    title: "Maatoori Akshith Portfolio",
    category: "Client Portfolio",
    tech: ["React", "Next.js", "Tailwind CSS"],
    description: "A personal portfolio website built for a client to establish a strong digital presence with custom branding and modern transitions.",
    image: "/assets/project-05.jpg",
    live: "https://maatoori-akshith.netlify.app/",
    glowColor: "rgba(236, 72, 153, 0.25)",
    accentBg: "from-pink-600/30 via-rose-600/10 to-transparent"
  },
  {
    id: "07",
    num: "07",
    shortName: "TeamZ",
    title: "TeamZ",
    category: "Corporate Website",
    tech: ["React", "HTML5", "CSS3"],
    description: "A corporate/business website designed to present company services professionally with clean sections, service showcases, and contact forms.",
    image: "/assets/project-06.jpg",
    live: "https://teamz09.netlify.app/",
    glowColor: "rgba(99, 102, 241, 0.25)",
    accentBg: "from-indigo-600/30 via-purple-600/10 to-transparent"
  },
  {
    id: "08",
    num: "08",
    shortName: "Noa Ellsworth",
    title: "Noa Ellsworth — Botanist Portfolio",
    category: "3D WebGL Experience",
    tech: ["Three.js", "WebGL", "GLSL Shaders", "Point Cloud"],
    description: "Full-screen portfolio hero where botanist Noa Ellsworth is drawn from 66,000 soft glowing dots in WebGL with interactive cursor lighting, dynamic head tracking, and glint sweeps.",
    image: "/assets/project-01.jpg",
    live: "/portfolio-noa-ellsworth.html",
    glowColor: "rgba(127, 168, 163, 0.35)",
    accentBg: "from-emerald-950/40 via-teal-900/20 to-transparent"
  }
];
