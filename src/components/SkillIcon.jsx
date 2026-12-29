import {
  Binary,
  Boxes,
  BrainCircuit,
  Bug,
  Code2,
  Coffee,
  Database,
  Globe,
  LineChart,
  MessageSquareHeart,
  Server,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import { FaCss3Alt } from 'react-icons/fa';
import {
  SiCplusplus,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiVercel,
} from 'react-icons/si';

const iconMap = {
  python: SiPython,
  cpp: SiCplusplus,
  java: Coffee,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: FaCss3Alt,
  sql: Database,
  react: SiReact,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  backend: Server,
  api: Globe,
  responsive: Smartphone,
  nlp: BrainCircuit,
  sentiment: MessageSquareHeart,
  evaluation: LineChart,
  preprocessing: SlidersHorizontal,
  git: SiGit,
  github: SiGithub,
  vscode: Code2,
  vercel: SiVercel,
  postman: SiPostman,
  debugging: Bug,
  dsa: Binary,
  oop: Boxes,
};

export default function SkillIcon({ iconKey, className = 'h-5 w-5' }) {
  const IconComponent = iconMap[iconKey] || Code2;
  return <IconComponent className={className} aria-hidden="true" />;
}
