import { Mail } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import { personalInfo } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

const footerLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-secondary)]/90 backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-5">
          <div className="max-w-xs lg:max-w-sm">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, 'home')}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1530] text-xs font-bold text-white dark:bg-[#2563EB]">
                {personalInfo.initials}
              </span>
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                {personalInfo.name}
              </span>
            </a>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
              {personalInfo.title} · {personalInfo.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[var(--text-secondary)] md:flex-nowrap lg:gap-x-5">
            {footerLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollTo(e, item.id)}
                className="link-underline hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[#2563EB]/40 hover:text-[var(--text-primary)]"
            >
              <SiGithub className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[#2563EB]/40 hover:text-[var(--text-primary)]"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[#2563EB]/40 hover:text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border)] pt-6 pr-14 text-xs text-[var(--text-secondary)] sm:pr-0">
          <p>© {CURRENT_YEAR} {personalInfo.name}. Built with React, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
