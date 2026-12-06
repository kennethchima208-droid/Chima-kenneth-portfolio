import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaPhp, FaGitAlt,
  FaGithub, FaBootstrap, FaSass, FaFigma, FaWordpress, FaLaravel, FaVuejs, FaCode,
} from "react-icons/fa";
import {
  SiDjango, SiFastapi, SiNextdotjs, SiTailwindcss, SiVite, SiMongodb, SiMysql,
  SiPostgresql, SiExpress, SiFirebase, SiSupabase,
} from "react-icons/si";

// Lower-case name (spaces removed) -> icon + colour.
const TECH = {
  html: [FaHtml5, "#E34F26"], html5: [FaHtml5, "#E34F26"],
  css: [FaCss3Alt, "#1572B6"], css3: [FaCss3Alt, "#1572B6"],
  javascript: [FaJs, "#D9A300"], js: [FaJs, "#D9A300"],
  react: [FaReact, "#149ECA"], reactjs: [FaReact, "#149ECA"],
  node: [FaNodeJs, "#539E43"], nodejs: [FaNodeJs, "#539E43"], "node.js": [FaNodeJs, "#539E43"],
  python: [FaPython, "#3776AB"],
  php: [FaPhp, "#777BB4"],
  django: [SiDjango, "#092E20"],
  fastapi: [SiFastapi, "#009688"],
  nextjs: [SiNextdotjs, "#000000"], "next.js": [SiNextdotjs, "#000000"],
  tailwind: [SiTailwindcss, "#0891B2"], tailwindcss: [SiTailwindcss, "#0891B2"],
  vite: [SiVite, "#646CFF"],
  mongodb: [SiMongodb, "#47A248"],
  mysql: [SiMysql, "#4479A1"],
  postgresql: [SiPostgresql, "#336791"], postgres: [SiPostgresql, "#336791"],
  express: [SiExpress, "#202124"],
  firebase: [SiFirebase, "#FFA000"],
  supabase: [SiSupabase, "#3ECF8E"],
  git: [FaGitAlt, "#F05032"],
  github: [FaGithub, "#181717"],
  bootstrap: [FaBootstrap, "#7952B3"],
  sass: [FaSass, "#CC6699"],
  figma: [FaFigma, "#F24E1E"],
  wordpress: [FaWordpress, "#21759B"],
  laravel: [FaLaravel, "#FF2D20"],
  vue: [FaVuejs, "#42B883"], vuejs: [FaVuejs, "#42B883"],
};

export default function TechBadge({ name }) {
  const key = String(name).toLowerCase().replace(/\s+/g, "");
  const [Icon, color] = TECH[key] || [FaCode, "#646B73"];
  return (
    <li className="tech">
      <Icon size={16} color={color} aria-hidden="true" />
      <span>{name}</span>
    </li>
  );
}
