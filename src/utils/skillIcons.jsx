import React from 'react';
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiCplusplus,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiGit,
  SiGithub,
  SiPandas,
  SiNumpy,
} from 'react-icons/si';
import { FaCss3Alt, FaJava } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import { TbBrandOpenai } from 'react-icons/tb';
import {
  Server,
  Layers,
  Database,
  HardDrive,
  Table,
  FileText,
  Presentation,
  Code2,
  CheckCircle2,
  BookOpen,
  FolderKanban,
  BarChart3,
  Brain,
  MessageSquare,
  Rocket,
  Terminal,
  Sparkles,
} from 'lucide-react';

export const CATEGORY_ACCENTS = {
  cyan: '#00E5FF',
  blue: '#3B82F6',
  violet: '#8B5CF6',
};

export const SKILL_ICON_META = {
  // Frontend
  HTML5: { Icon: SiHtml5, color: '#FB923C', short: 'H5' },
  CSS3: { Icon: FaCss3Alt, color: '#38BDF8', short: 'C3' },
  'JavaScript (ES6+)': { Icon: SiJavascript, color: '#FACC15', short: 'JS' },
  'React.js': { Icon: SiReact, color: '#22D3EE', short: 'RE' },

  // Backend
  'Node.js': { Icon: SiNodedotjs, color: '#4ADE80', short: 'NO' },
  'Express.js': { Icon: SiExpress, color: '#E2E8F0', short: 'EX' },
  'RESTful APIs': { Icon: Server, color: '#60A5FA', short: 'AP' },
  'CRUD Operations': { Icon: Layers, color: '#93C5FD', short: 'CR' },

  // Programming Languages
  Python: { Icon: SiPython, color: '#38BDF8', short: 'PY' },
  Java: { Icon: FaJava, color: '#FB923C', short: 'JV' },
  'C++': { Icon: SiCplusplus, color: '#A78BFA', short: 'C+' },

  // Database
  MongoDB: { Icon: SiMongodb, color: '#34D399', short: 'MG' },
  'Mongoose ODM': { Icon: SiMongoose, color: '#F87171', short: 'MN' },
  MySQL: { Icon: SiMysql, color: '#38BDF8', short: 'MY' },
  SQL: { Icon: Database, color: '#67E8F9', short: 'SQ' },
  DBMS: { Icon: HardDrive, color: '#22D3EE', short: 'DB' },

  // Tools & Office
  Git: { Icon: SiGit, color: '#FB923C', short: 'GT' },
  GitHub: { Icon: SiGithub, color: '#E2E8F0', short: 'GH' },
  'VS Code': { Icon: VscVscode, color: '#38BDF8', short: 'VS' },
  'Excel (Basic & Advanced)': { Icon: Table, color: '#34D399', short: 'XL' },
  'MS Word': { Icon: FileText, color: '#60A5FA', short: 'WD' },
  'MS PowerPoint': { Icon: Presentation, color: '#FB923C', short: 'PP' },

  // Professional
  'Full-Stack Development': { Icon: Code2, color: '#C4B5FD', short: 'FS' },
  'Testing Process': { Icon: CheckCircle2, color: '#A78BFA', short: 'TS' },
  Documentation: { Icon: BookOpen, color: '#DDD6FE', short: 'DC' },
  'Record Management': { Icon: FolderKanban, color: '#8B5CF6', short: 'RM' },

  // Data & AI
  Pandas: { Icon: SiPandas, color: '#A78BFA', short: 'PD' },
  NumPy: { Icon: SiNumpy, color: '#38BDF8', short: 'NP' },
  'Data Analysis': { Icon: BarChart3, color: '#22D3EE', short: 'DA' },
  'Machine Learning': { Icon: Brain, color: '#67E8F9', short: 'ML' },
  NLP: { Icon: MessageSquare, color: '#38BDF8', short: 'NL' },
  'Model Deployment': { Icon: Rocket, color: '#00E5FF', short: 'MD' },
  'Prompt Engineering': { Icon: Terminal, color: '#7DD3FC', short: 'PE' },
  ChatGPT: { Icon: TbBrandOpenai, color: '#34D399', short: 'CG' },
  'Intro to Artificial Intelligence': { Icon: Sparkles, color: '#67E8F9', short: 'AI' },
};

export function getSkillIconMeta(skillName) {
  return (
    SKILL_ICON_META[skillName] || {
      Icon: Code2,
      color: '#00E5FF',
      short: skillName.slice(0, 2).toUpperCase(),
    }
  );
}

export function SkillGlyph({ name, className = 'h-4 w-4' }) {
  const { Icon, color } = getSkillIconMeta(name);
  return <Icon aria-hidden="true" className={className} style={{ color }} />;
}
