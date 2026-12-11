import { siteUrl } from './site';

export type ProjectStatus = 'Live' | 'Completed';

export interface Project {
  id: number;
  slug: string;
  title: string;
  /** The problem the project set out to solve. */
  problem: string;
  /** What I personally built — kept short so it is not repeated in Experience. */
  contribution: string;
  stack: string[];
  status: ProjectStatus;
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  /** Cross-link to a related role instead of repeating its description. */
  related?: { label: string; href: string };
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: 'jobhub-ai',
    title: 'JobHub AI — Job Portal Platform',
    problem:
      'Candidates and recruiters needed one place to find openings, post jobs, apply and track applications with role-specific access.',
    contribution:
      'Built the full-stack MERN portal with Student and Recruiter roles, REST APIs, JWT authentication, role-based access control, MongoDB, Cloudinary uploads, Redux Toolkit state management and a responsive React/Tailwind UI.',
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redux Toolkit',
      'Tailwind CSS',
      'JWT',
      'Cloudinary',
    ],
    status: 'Live',
    image: '/images/projects/job-portal.jpg',
    liveUrl: 'https://job-portal-kappa-nine.vercel.app/',
    githubUrl: 'https://github.com/Darshangoswami07/Job-Portal',
    featured: true,
  },
  {
    id: 2,
    slug: 'paypilot',
    title: 'PayPilot',
    problem: 'A single place to manage bills.',
    contribution: 'Built a bill-management platform.',
    stack: [],
    status: 'Live',
  },
  {
    id: 3,
    slug: 'meridian-market',
    title: 'Meridian Market — E-commerce Website',
    problem:
      'A responsive storefront where visitors can browse products and use a working shopping cart.',
    contribution:
      'Built the Angular app with components, services, routing and state management, styled with Tailwind CSS.',
    stack: ['Angular', 'TypeScript', 'RxJS', 'HTML', 'Tailwind CSS'],
    status: 'Live',
    image: '/images/projects/angular-shopping-app.jpg',
    liveUrl: 'https://shopping-app-meridian.vercel.app/',
  },
  {
    id: 4,
    slug: 'trackflow',
    title: 'TrackFlow',
    problem:
      'Customers and delivery staff needed live order-status updates from dispatch through delivery.',
    contribution:
      'Built a Python/FastAPI backend exposing delivery status over a REST API and a React Native app for both audiences.',
    stack: ['Python', 'FastAPI', 'React Native', 'REST APIs'],
    status: 'Completed',
    related: { label: 'Freelance role', href: '/#experience' },
    featured: true,
  },
  {
    id: 5,
    slug: 'chess-app',
    title: 'Chess App — Real-Time Chess',
    problem: 'Two players needed a way to create or join live chess matches.',
    contribution:
      'Built the React frontend and the Node.js/Express backend with Socket.io for real-time game logic.',
    stack: ['React', 'Node.js', 'Express.js', 'Socket.io'],
    status: 'Completed',
  },
  {
    id: 6,
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    problem:
      'One place to present projects, skills and experience, with a way for recruiters to get in touch.',
    contribution:
      'Built this Next.js portfolio with an AI assistant, appointment booking and a private CV manager.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    status: 'Live',
    image: '/images/projects/portfolio.jpg',
    liveUrl: siteUrl,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project | null; next: Project | null } {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
