import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import ProjectThumbnail from '../components/ProjectThumbnail';
import SectionHeading from '../components/SectionHeading';
import { projectsData } from '../data/portfolioData';
import { staggerContainerVariants, staggerItemVariants } from '../utils/motionVariants';

export default function Projects() {
  return (
    <PageWrapper title="Projects">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured Projects"
          subtitle="Full-stack web applications, open-source contributions, and AI-powered developer tools."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid gap-8 lg:grid-cols-2"
        >
          {projectsData.map((project) => (
            <motion.article
              key={project.id}
              variants={staggerItemVariants}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-lg"
            >
              {/* Thumbnail */}
              <Link
                to={`/projects/${project.id}`}
                className="block h-52 overflow-hidden border-b border-[var(--border)] sm:h-56"
              >
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ProjectThumbnail type={project.thumbnailType} />
                </div>
              </Link>

              {/* Content */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                      {project.category}
                    </span>

                    {project.highlights && (
                      <div className="flex flex-wrap gap-1.5">
                        {project.highlights.map((badge) => (
                          <span
                            key={badge}
                            className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <h2 className="mt-4 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    <Link
                      to={`/projects/${project.id}`}
                      className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                    >
                      {project.name}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.shortDescription}
                  </p>

                  {/* Tech Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-5">
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#2563EB]/40 hover:bg-[var(--bg-secondary)]"
                    >
                      <SiGithub className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  ) : (
                    <span
                      title="Repository URL can be configured in src/data/portfolioData.js"
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-dashed border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] opacity-70"
                    >
                      <SiGithub className="h-3.5 w-3.5" />
                      GitHub (Unlinked)
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#2563EB]/40 hover:bg-[var(--bg-secondary)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  ) : (
                    <span
                      title="Live Demo URL can be configured in src/data/portfolioData.js"
                      className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-dashed border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] opacity-70"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo (Unlinked)
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </PageWrapper>
  );
}
