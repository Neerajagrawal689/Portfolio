import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import SectionHeading from '../components/SectionHeading';
import SkillIcon from '../components/SkillIcon';
import { skillCategories } from '../data/portfolioData';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motionVariants';

export default function Skills() {
  return (
    <PageWrapper title="Skills">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills &amp; Capabilities"
          subtitle="Technologies, frameworks, AI/ML workflows, and engineering practices I work with."
        />

        <div className="mt-12 space-y-10">
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 sm:p-8"
            >
              <div className="border-b border-[var(--border)] pb-4">
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {category.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {category.description}
                </p>
              </div>

              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={staggerItemVariants}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center gap-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3.5 transition-colors duration-200 hover:border-[#2563EB]/40 hover:bg-[var(--bg-primary)] hover:shadow-xs"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] transition-transform duration-200 group-hover:scale-110 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                      <SkillIcon iconKey={skill.iconKey} className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
