import type { LucideIcon } from 'lucide-react';
import { Code2, Server, Wrench, Rocket } from 'lucide-react';

export interface SkillGroup {
  category: string;
  icon: LucideIcon;
  gradient: string;
  /** Plain lists — no invented proficiency numbers. */
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: Code2,
    gradient: 'from-blue-500 to-blue-600',
    items: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend',
    icon: Server,
    gradient: 'from-cyan-500 to-blue-600',
    items: ['Node.js', 'Express.js'],
  },
  {
    category: 'Tools & Others',
    icon: Wrench,
    gradient: 'from-blue-400 to-cyan-500',
    items: ['Git', 'GitHub', 'REST APIs', 'Axios', 'JWT Authentication'],
  },
  {
    category: 'Learning',
    icon: Rocket,
    gradient: 'from-violet-500 to-fuchsia-600',
    items: ['AWS (EC2, S3)', 'CI/CD Basics'],
  },
];
