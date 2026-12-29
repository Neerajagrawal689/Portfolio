import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, FileImage } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import SectionHeading from '../components/SectionHeading';
import { certificationsData } from '../data/portfolioData';
import { staggerContainerVariants, staggerItemVariants } from '../utils/motionVariants';

export default function Certifications() {
  return (
    <PageWrapper title="Certifications">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications &amp; Coursework"
          subtitle="Verified technical certifications in Artificial Intelligence, Python, and C++."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {certificationsData.map((cert) => (
            <motion.article
              key={cert.id}
              variants={staggerItemVariants}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-md sm:p-7"
            >
              <div>
                {/* Certificate Image or Configurable Slot */}
                {cert.certificateImageUrl ? (
                  <div className="mb-5 overflow-hidden rounded-xl border border-[var(--border)]">
                    <img
                      src={cert.certificateImageUrl}
                      alt={`${cert.title} Certificate`}
                      className="aspect-[16/9] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="mb-5 flex items-center justify-between rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                        <Award className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)]">
                          Certificate Preview Slot
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)]">
                          Configurable via certificateImageUrl
                        </p>
                      </div>
                    </div>
                    <FileImage className="h-4 w-4 text-[var(--text-secondary)]" />
                  </div>
                )}

                <h2 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {cert.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                  <Calendar className="h-3.5 w-3.5" />
                  {cert.date}
                </span>

                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
                  >
                    View Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-[var(--text-secondary)]">
                    Credential link slot
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </PageWrapper>
  );
}
