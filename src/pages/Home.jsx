import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  User,
} from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { heroHighlights, personalInfo, projectsData } from '../data/portfolioData';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motionVariants';

export default function Home() {
  return (
    <PageWrapper title="Home">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Side */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div variants={staggerItemVariants}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] dark:border-[#3B82F6]/30 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
                </span>
                {personalInfo.availability}
              </span>
            </motion.div>

            <motion.h1
              variants={staggerItemVariants}
              className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
            >
              Hi, I&apos;m
              <span className="block text-[#2563EB] dark:text-[#60A5FA]">
                {personalInfo.name}.
              </span>
            </motion.h1>

            <motion.p
              variants={staggerItemVariants}
              className="mt-4 text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              variants={staggerItemVariants}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]"
            >
              {personalInfo.intro}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              variants={staggerItemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <a
                href={personalInfo.resumeUrl}
                download="Neeraj_Agrawal_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-[var(--bg-secondary)]"
              >
                <Download className="h-4 w-4 text-[#2563EB]" />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={staggerItemVariants}
              className="mt-8 flex flex-wrap items-center gap-5 border-t border-[var(--border)] pt-6 text-sm"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <SiGithub className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <FaLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="link-underline inline-flex items-center gap-2 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
                {personalInfo.email}
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side: Clean Portrait Layout with Replaceable Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-3xl bg-[#EFF6FF] dark:bg-[#2563EB]/10"
              />
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] shadow-sm">
                {personalInfo.profileImageUrl ? (
                  <img
                    src={personalInfo.profileImageUrl}
                    alt={personalInfo.name}
                    className="aspect-[4/5] w-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-gradient-to-b from-[#F7F9FC] to-[#EFF6FF] p-8 text-center dark:from-[#101D3D] dark:to-[#0B1530]">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#2563EB]/25 bg-white text-[#2563EB] shadow-xs dark:bg-[#0B1530] dark:text-[#60A5FA]">
                      <User className="h-10 w-10" strokeWidth={1.6} />
                    </div>
                    <p className="mt-5 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                      {personalInfo.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                      Profile Photo Placeholder
                    </p>
                    <span className="mt-4 inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      Configure profileImageUrl
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Minimal Highlights Section Below Hero */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {heroHighlights.map((item) => (
            <motion.div
              key={item.value}
              variants={staggerItemVariants}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/35"
            >
              <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                {item.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Quick Featured Projects Preview */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-secondary)] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <span className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#60A5FA]">
                Selected Work
              </span>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]"
            >
              View all projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-8 grid gap-5 md:grid-cols-2"
          >
            {projectsData.slice(0, 2).map((project) => (
              <motion.div
                key={project.id}
                variants={staggerItemVariants}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/35 hover:shadow-md"
              >
                <div>
                  <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.shortDescription}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
                  >
                    Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
