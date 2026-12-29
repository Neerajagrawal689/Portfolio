import { motion } from 'framer-motion';
import { Briefcase, Calendar, GitPullRequest, MapPin } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import SectionHeading from '../components/SectionHeading';
import { experienceTimeline } from '../data/portfolioData';
import { staggerContainerVariants, staggerItemVariants } from '../utils/motionVariants';

export default function Experience() {
  return (
    <PageWrapper title="Experience">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internships &amp; Engineering Experience"
          subtitle="Hands-on full-stack, open-source, and AI/ML engineering contributions."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative mt-12 border-l-2 border-[var(--border)] pl-6 sm:pl-10 space-y-8"
        >
          {experienceTimeline.map((exp) => (
            <motion.article
              key={exp.id}
              variants={staggerItemVariants}
              className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 shadow-xs transition-all duration-200 hover:border-[#2563EB]/35 hover:shadow-md sm:p-8"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[33px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] ring-4 ring-[var(--bg-primary)] sm:-left-[49px]" />

              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.organization}</span>
                  </div>
                  <h2 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {exp.role}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]">
                    <Calendar className="h-3.5 w-3.5 text-[#2563EB]" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.mode}
                  </span>
                </div>
              </div>

              {exp.highlight && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                  <GitPullRequest className="h-3.5 w-3.5" />
                  <span>Highlight: {exp.highlight}</span>
                </div>
              )}

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {exp.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </PageWrapper>
  );
}
