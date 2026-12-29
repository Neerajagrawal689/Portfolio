import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { SiGithub } from 'react-icons/si';
import { easeCurve } from '../utils/motionVariants';
import ProjectThumbnail from './ProjectThumbnail';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B1530]/65 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: easeCurve }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky top-0 float-right flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[#2563EB]/40 hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-12">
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

            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {project.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.overview}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1530] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17254E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                >
                  <SiGithub className="h-4 w-4" />
                  GitHub Repository
                </a>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)]">
                  <SiGithub className="h-4 w-4" />
                  GitHub Link Not Configured
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)]">
                  <ExternalLink className="h-4 w-4" />
                  Live Demo Not Configured
                </span>
              )}
            </div>

            {/* Preview */}
            <div className="mt-6 h-56 overflow-hidden rounded-2xl border border-[var(--border)] sm:h-64">
              <ProjectThumbnail type={project.thumbnailType} />
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <AlertCircle className="h-4 w-4 text-[#2563EB]" />
                  <h4>Problem Statement</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <Lightbulb className="h-4 w-4 text-[#2563EB]" />
                  <h4>Solution</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Contributions & Architecture */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-5">
                <h4 className="text-sm font-bold text-[var(--text-primary)]">
                  Key Features &amp; Contributions
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.keyContributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[var(--text-secondary)] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-5">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#2563EB]" />
                  <h4 className="text-sm font-bold text-[var(--text-primary)]">Architecture</h4>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.architecture.map((step) => (
                    <li
                      key={step}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-xs text-[var(--text-secondary)]"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Screenshots Placeholder */}
            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-5">
              <h4 className="text-sm font-bold text-[var(--text-primary)]">
                Project Screenshots
              </h4>
              {project.screenshots && project.screenshots.length > 0 ? (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {project.screenshots.map((shot, idx) => (
                    <img
                      key={idx}
                      src={shot.url}
                      alt={shot.caption || `${project.name} screenshot ${idx + 1}`}
                      className="rounded-lg border border-[var(--border)] object-cover"
                      loading="lazy"
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-3 flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-8 text-center">
                  <ImageIcon className="h-6 w-6 text-[var(--text-secondary)]" />
                  <p className="mt-2 text-xs font-medium text-[var(--text-primary)]">
                    Screenshots Placeholder
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    Configure <code className="font-mono">screenshots</code> in{' '}
                    <code className="font-mono">src/data/portfolioData.js</code>
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
