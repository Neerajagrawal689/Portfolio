import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useRef, useState } from 'react';
import { SiGithub } from 'react-icons/si';
import { projectCardVariants } from '../utils/motionVariants';
import Magnetic from './Magnetic';
import ProjectThumbnail from './ProjectThumbnail';

export default function ProjectCard3D({ project, onOpenDetails }) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [finePointer] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: fine)').matches;
  });

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const springRotateY = useSpring(rotateY, { stiffness: 260, damping: 24 });

  const canTilt = finePointer && !prefersReducedMotion;

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(xPct * 8); // max ±4deg
    rotateX.set(-yPct * 8);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      variants={prefersReducedMotion ? undefined : projectCardVariants}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          canTilt
            ? {
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        whileHover={prefersReducedMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.25 }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] shadow-xs transition-all duration-300 hover:border-[#2563EB]/50 hover:shadow-[0_22px_45px_-18px_rgba(37,99,235,0.28)]"
      >
        {/* Thumbnail */}
        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          aria-label={`View details for ${project.name}`}
          className="block h-52 w-full cursor-pointer overflow-hidden border-b border-[var(--border)] text-left sm:h-56 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
            <ProjectThumbnail type={project.thumbnailType} />
          </div>
        </button>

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

            <h3 className="mt-4 text-xl font-bold tracking-tight text-[var(--text-primary)]">
              <button
                type="button"
                onClick={() => onOpenDetails(project)}
                className="cursor-pointer text-left transition-colors duration-200 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] focus:outline-none"
              >
                {project.name}
              </button>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.shortDescription}
            </p>

            {/* Key Contributions preview */}
            <ul className="mt-4 space-y-1.5">
              {project.keyContributions.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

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
            <Magnetic strength={0.28}>
              <button
                type="button"
                onClick={() => onOpenDetails(project)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8]"
              >
                View Details
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </Magnetic>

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
                GitHub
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
                Live Demo
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
