import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github, Sparkles } from 'lucide-react';
import Layout from '../../components/Layout';
import { projects, getProjectBySlug, getAdjacentProjects, type Project } from '../../data/projects';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portfolio-rouge-ten-ric6b2uei5.vercel.app';

const statusStyles: Record<Project['status'], string> = {
  Live: 'bg-green-500/10 text-green-600 dark:text-green-400',
  Completed: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'In Progress': 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
};

const statusDot: Record<Project['status'], string> = {
  Live: 'bg-green-500',
  Completed: 'bg-blue-500',
  'In Progress': 'bg-cyan-500',
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.title} — Case Study`;
  const description = project.description;
  const url = `${siteUrl}/projects/${project.slug}`;
  const imageUrl = project.image ?? '/images/darshan-2.jpg';

  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: 'article',
      url,
      title,
      description,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: `${siteUrl}/projects/${project.slug}`,
    image: project.image ? `${siteUrl}${project.image}` : undefined,
    author: {
      '@type': 'Person',
      name: 'Darshan Giri Goswami',
      url: siteUrl,
    },
    keywords: project.tags.join(', '),
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
  };

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm">
            <Link href="/#projects" className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
              Projects
            </Link>
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <span className="text-zinc-700 dark:text-zinc-300 font-medium truncate">{project.title}</span>
          </nav>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors mb-6"
          >
            <ArrowLeft size={15} />
            Back to all projects
          </Link>

          {/* Cover */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-900/10 dark:border-white/10 bg-linear-to-br from-blue-500/20 via-cyan-400/10 to-zinc-900/5 mb-8">
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes="(min-width: 768px) 56rem, 100vw"
                className="object-cover object-top"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-blue-500/50 dark:text-cyan-400/50" />
              </div>
            )}
            <span
              className={`absolute top-4 left-4 inline-flex items-center gap-1.5 pl-2 pr-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md ${statusStyles[project.status]}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusDot[project.status]}`} />
              {project.status}
            </span>
            {project.featured && (
              <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-zinc-900/80 text-blue-600 dark:text-cyan-400 backdrop-blur-md">
                <Sparkles className="w-3 h-3" />
                Featured
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            {project.title}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-10 max-w-3xl">
            {project.longDescription}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-500 mb-3">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-300 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-500 mb-3">
                Key Features
              </h2>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 dark:text-cyan-400 mt-0.5 shrink-0" />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-8 border-t border-zinc-900/[0.06] dark:border-white/[0.06] mb-14">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-zinc-900/[0.04] dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-900/[0.08] dark:hover:bg-white/[0.1] transition-colors"
              >
                <Github size={16} />
                <span>View Source</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
              >
                <ExternalLink size={16} />
                <span>Visit Live Site</span>
              </a>
            )}
          </div>

          {/* Prev / Next */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-zinc-900/[0.06] dark:border-white/[0.06]">
            {prev && (
              <Link
                href={`/projects/${prev.slug}`}
                className="surface-card group flex items-center gap-3 p-4 rounded-xl"
              >
                <ArrowLeft className="w-4 h-4 text-zinc-400 dark:text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-500 mb-0.5">Previous</p>
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 truncate">{prev.title}</p>
                </div>
              </Link>
            )}
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="surface-card group flex items-center justify-end gap-3 p-4 rounded-xl text-right sm:col-start-2"
              >
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 dark:text-zinc-500 mb-0.5">Next</p>
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 truncate">{next.title}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-400 dark:text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
