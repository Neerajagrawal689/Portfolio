import { motion } from 'framer-motion';
import { Code2, Cpu, GraduationCap, MapPin, Target } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import SectionHeading from '../components/SectionHeading';
import { aboutData, educationTimeline } from '../data/portfolioData';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motionVariants';

export default function About() {
  return (
    <PageWrapper title="About">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering reliable web systems and intelligent software."
          subtitle="A closer look at my academic background, technical focus, and software engineering goals."
        />

        {/* Introduction & Career Goals */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 sm:p-8 lg:col-span-7"
          >
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Professional Introduction
            </h2>
            {aboutData.introduction.map((para, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {para}
              </p>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                Career Goals
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {aboutData.careerGoals}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-[var(--border)] pt-4 text-xs font-medium text-[var(--text-secondary)]">
              <MapPin className="h-4 w-4 text-[#2563EB]" />
              <span>Based in Bharatpur, Rajasthan, India · Open to Remote &amp; On-site Roles</span>
            </div>
          </motion.div>
        </div>

        {/* Technical & Development Interests */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          <motion.div
            variants={staggerItemVariants}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                <Cpu className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Technical Interests
              </h2>
            </div>
            <ul className="mt-5 space-y-3">
              {aboutData.technicalInterests.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={staggerItemVariants}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                <Code2 className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Development Interests
              </h2>
            </div>
            <ul className="mt-5 space-y-3">
              {aboutData.developmentInterests.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Education Timeline */}
        <div className="mt-16">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#60A5FA]">
              Academic Background
            </span>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Education Timeline
            </h2>
          </motion.div>

          <div className="relative mt-8 border-l-2 border-[var(--border)] pl-6 sm:pl-8">
            {educationTimeline.map((edu) => (
              <motion.div
                key={edu.id}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-7"
              >
                <span className="absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] ring-4 ring-[var(--bg-primary)] sm:-left-[41px]" />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] sm:flex dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">
                        {edu.degree} — {edu.field}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {edu.university}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">
                      {edu.duration}
                    </span>
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
