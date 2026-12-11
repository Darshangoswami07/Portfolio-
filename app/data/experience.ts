export type ExperienceType = 'internship' | 'freelance' | 'education' | 'training';

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  duration?: string;
  description: string;
  technologies?: string[];
  achievements?: string[];
  type: ExperienceType;
  /** Cross-link instead of repeating a project's description. */
  relatedProject?: { label: string; href: string };
}

export const experiences: Experience[] = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'CADL',
    location: 'Zirakpur, Punjab',
    duration: '07/2024 – 01/2025',
    description:
      'Developed responsive web applications using HTML, CSS, JavaScript and React, following modern UI/UX standards.',
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Responsive Design', 'API Integration'],
    achievements: [
      'Built reusable React components to improve maintainability and performance',
      'Collaborated with backend and design teams to integrate APIs and deliver scalable interfaces',
      'Implemented responsive layouts and optimized the user experience across devices',
    ],
    type: 'internship',
  },
  {
    id: 2,
    title: 'Freelance Developer — TrackFlow',
    company: 'Freelance',
    location: 'Remote',
    duration: '2025',
    description: 'Delivered TrackFlow for a freelance client.',
    type: 'freelance',
    relatedProject: { label: 'View TrackFlow project', href: '/projects/trackflow' },
  },
  {
    id: 3,
    title: 'Master of Computer Applications (MCA)',
    company: 'Amity University Online',
    location: 'Online',
    description: 'Studies completed, final result awaited.',
    type: 'education',
  },
  {
    id: 4,
    title: 'Bachelor of Computer Applications (BCA)',
    company: 'Amrapali Group of Institutes',
    location: 'Haldwani, Uttarakhand',
    duration: '2021 – 2024',
    description:
      'Completed undergraduate studies in computer applications with practical exposure to programming, web development and software fundamentals.',
    technologies: ['Programming Fundamentals', 'Databases', 'Web Technologies'],
    type: 'education',
  },
];
