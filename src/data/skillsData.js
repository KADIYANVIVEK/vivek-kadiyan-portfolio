import {
  SiTypescript,
  SiTailwindcss,
  SiDotnet,
  SiMysql,
  SiPostman,
} from "react-icons/si";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaMicrosoft,
  FaCode,
} from "react-icons/fa";

export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: FaReact },
      { name: "JavaScript", icon: FaJs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: ".NET Core", icon: SiDotnet },
      { name: "ASP.NET Core", icon: SiDotnet },
      { name: "NodeJs", icon: FaJs },
    ],
  },
  {
    title: "Database & Cloud",
    skills: [
      { name: "SQL Server", icon: SiMysql },
      { name: "Azure", icon: FaMicrosoft },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: FaCode },
      { name: "Postman", icon: SiPostman },
    ],
  },
];