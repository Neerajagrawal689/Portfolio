import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  AlertCircle,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { Link, useParams } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import ProjectThumbnail from '../components/ProjectThumbnail';
import { projectsData } from '../data/portfolioData';
import { fadeUpVariants } from '../utils/motionVariants';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <PageWrapper title="Project Not Found">
        <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Project not found
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            The requested project does not exist or may have been moved.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </section>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper title={project.shortName || project.name}>
      <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        {/* Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="mt-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
              {project.category}
            </span>
            {project.highlights?.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                {item}
              </span>
            ))}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {project.name}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.overview}
          </p>

          {/* Action Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1530] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17254E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
              >
                <SiGithub className="h-4 w-4" />
                GitHub Repository
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)]">
                <SiGithub className="h-4 w-4" />
                GitHub Link Not Configured
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)]">
                <ExternalLink className="h-4 w-4" />
                Live Demo Not Configured
              </span>
            )}
          </div>
        </motion.div>

        {/* Visual Preview Banner */}
        <motion.div
          variants={fadeUpVariants}
          custom={0.08}
          initial="hidden"
          animate="visible"
          className="mt-10 h-64 overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm sm:h-80"
        >
          <ProjectThumbnail type={project.thumbnailType} />
        </motion.div>

        {/* Problem Statement & Solution */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <motion.section
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--text-primary)]">
              <AlertCircle className="h-4.5 w-4.5 text-[#2563EB]" />
              <h2>Problem Statement</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.problemStatement}
            </p>
          </motion.section>

          <motion.section
            variants={fadeUpVariants}
            custom={0.08}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--text-primary)]">
              <Lightbulb className="h-4.5 w-4.5 text-[#2563EB]" />
              <h2>Solution</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.solution}
            </p>
          </motion.section>
        </div>

        {/* Key Features & Architecture */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <motion.section
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6"
          >
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Key Features &amp; Contributions
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.keyContributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            variants={fadeUpVariants}
            custom={0.08}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6"
          >
            <div className="flex items-center gap-2">
              <Layers className="h-4.5 w-4.5 text-[#2563EB]" />
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Architecture
              </h2>
            </div>
            <ul className="mt-4 space-y-3">
              {project.architecture.map((step) => (
                <li
                  key={step}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-secondary)]"
                >
                  {step}
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Technology Stack */}
        <motion.section
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6"
        >
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Project Screenshots */}
        <motion.section
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6"
        >
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Project Screenshots
          </h2>

          {project.screenshots && project.screenshots.length > 0 ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot, idx) => (
                <img
                  key={idx}
                  src={shot.url}
                  alt={shot.caption || `${project.name} screenshot ${idx + 1}`}
                  className="rounded-xl border border-[var(--border)] object-cover"
                  loading="lazy"
                />
              ))}
            </div>
          ) : (
            <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-12 text-center">
              <ImageIcon className="h-8 w-8 text-[var(--text-secondary)]" />
              <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                Screenshots Placeholder
              </p>
              <p className="mt-1 max-w-md text-xs text-[var(--text-secondary)]">
                Add screenshot image paths to the <code className="font-mono">screenshots</code> array for this project in{' '}
                <code className="font-mono">src/data/portfolioData.js</code>.
              </p>
            </div>
          )}
        </motion.section>
      </article>
    </PageWrapper>
  );
}
