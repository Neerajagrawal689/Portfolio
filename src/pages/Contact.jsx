import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import { useState } from 'react';
import PageWrapper from '../components/PageWrapper';
import SectionHeading from '../components/SectionHeading';
import { contactConfig, personalInfo } from '../data/portfolioData';
import { fadeUpVariants } from '../utils/motionVariants';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'idle', message: '' });
      return;
    }

    if (!contactConfig.endpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'Email delivery service is not configured yet (set VITE_CONTACT_ENDPOINT in .env). Please reach out directly via email below.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '' });
    try {
      const response = await fetch(contactConfig.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setForm(initialForm);
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send your message right now. Please try again or email directly.',
      });
    }
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    form.message ? `From: ${form.name} (${form.email})\n\n${form.message}` : ''
  )}`;

  return (
    <PageWrapper title="Contact">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={contactConfig.heading}
          subtitle={contactConfig.description}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Information */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6 sm:p-8 lg:col-span-5"
          >
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Contact Information
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Direct channels for internship inquiries, software engineering roles, and collaborations.
            </p>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2563EB]" />
                <div>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">Name</p>
                  <p className="font-semibold text-[var(--text-primary)]">{personalInfo.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2563EB]" />
                <div>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="font-semibold text-[var(--text-primary)] hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2563EB]" />
                <div>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">Phone</p>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                    className="font-semibold text-[var(--text-primary)] hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#2563EB]" />
                <div>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">Location</p>
                  <p className="font-semibold text-[var(--text-primary)]">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-[var(--border)] pt-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#2563EB]/40"
              >
                <SiGithub className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#2563EB]/40"
              >
                <FaLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeUpVariants}
            custom={0.08}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Project collaboration"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {status.type === 'success' && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {(status.type === 'error' || status.type === 'unconfigured') && (
                <div className="space-y-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-800 dark:text-amber-300">
                  <div className="flex items-start gap-2.5 font-medium">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.message}</span>
                  </div>
                  <div>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 font-semibold underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in your email client ({personalInfo.email})
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
