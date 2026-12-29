import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  FileImage,
  GitPullRequest,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Target,
  User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import Magnetic from '../components/Magnetic';
import ProjectCard3D from '../components/ProjectCard3D';
import ProjectDetailModal from '../components/ProjectDetailModal';
import SectionHeading from '../components/SectionHeading';
import SectionTransition from '../components/SectionTransition';
import SkillIcon from '../components/SkillIcon';
import TextReveal from '../components/TextReveal';
import {
  aboutData,
  aboutHighlights,
  certificationsData,
  contactConfig,
  educationTimeline,
  experienceTimeline,
  personalInfo,
  projectsData,
  skillCategories,
} from '../data/portfolioData';
import {
  clipRevealVariants,
  easeCurve,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from '../utils/motionVariants';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const timelineRef = useRef(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const smoothTimelineScale = useSpring(timelineProgress, {
    stiffness: 140,
    damping: 26,
  });

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

      if (!response.ok) throw new Error('Failed to send message');

      setForm(initialForm);
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to send your message right now. Please try again or email directly.',
      });
    }
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    form.message ? `From: ${form.name} (${form.email})\n\n${form.message}` : ''
  )}`;

  return (
    <main className="relative z-10">
      {/* ==================== 1. HOME / HERO SECTION ==================== */}
      <section
        id="home"
        className="scroll-mt-16 mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easeCurve }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#DBEAFE]/70 px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] dark:border-[#3B82F6]/30 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
                </span>
                {personalInfo.availability}
              </span>
            </motion.div>

            <div className="mt-6">
              <TextReveal
                text="Neeraj Agrawal."
                as="h1"
                highlightWords={['Neeraj', 'Agrawal']}
                immediate
                delay={0.08}
                className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: easeCurve }}
              className="mt-4 text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: easeCurve }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]"
            >
              {personalInfo.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: easeCurve }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.22}>
                <a
                  href="#projects"
                  onClick={(e) => scrollToSection(e, 'projects')}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_12px_28px_-10px_rgba(37,99,235,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  View My Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={personalInfo.resumeUrl}
                  download="Neeraj_Agrawal_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-[var(--bg-secondary)]"
                >
                  <Download className="h-4 w-4 text-[#2563EB]" />
                  Download Resume
                </a>
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5, ease: easeCurve }}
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
          </div>

          {/* Right Side: Profile Image Mask Reveal + Subtle Floating Element */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-3xl bg-[#DBEAFE]/70 dark:bg-[#2563EB]/10"
              />

              {/* Subtle floating chip (outside clipPath so it is never clipped) */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, -6, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: { duration: 0.5, delay: 0.45 },
                        y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="absolute -top-3 -right-3 z-10 hidden items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/95 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-md backdrop-blur-sm sm:inline-flex"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>MERN &amp; AI/ML</span>
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 0,
                        clipPath: 'inset(10% 0% 10% 0% round 16px)',
                        scale: 0.96,
                      }
                }
                animate={{
                  opacity: 1,
                  clipPath: 'inset(0% 0% 0% 0% round 16px)',
                  scale: 1,
                }}
                transition={{ duration: 0.75, delay: 0.18, ease: easeCurve }}
                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] shadow-sm"
              >
                {personalInfo.profileImageUrl ? (
                  <img
                    src={personalInfo.profileImageUrl}
                    alt={personalInfo.name}
                    className="aspect-[4/5] w-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-gradient-to-b from-[#F8FAFC] to-[#DBEAFE]/60 p-8 text-center dark:from-[#101D3D] dark:to-[#0B1530]">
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
              </motion.div>
            </div>
          </div>
        </div>

        {/* Animated Scroll-Down Indicator */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
            aria-label="Scroll down to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[#2563EB]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-primary)] transition-colors group-hover:border-[#2563EB]/40"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </div>
      </section>

      {/* ==================== 2. ABOUT ME SECTION ==================== */}
      <SectionTransition id="about">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            eyebrow="About Me"
            title="Engineering reliable web systems and intelligent software."
            highlightWords={['reliable', 'intelligent']}
            subtitle="A closer look at my academic background, technical focus, and software engineering goals."
          />

          {/* 5 Premium Highlight Cards */}
          <motion.div
            variants={staggerContainerVariants}
            custom={0.1}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView={prefersReducedMotion ? undefined : 'visible'}
            viewport={VIEWPORT_CONFIG}
            className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5"
          >
            {aboutHighlights.map((item) => (
              <motion.div
                key={item.value}
                variants={staggerItemVariants}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/90 p-4 backdrop-blur-xs transition-colors duration-200 hover:border-[#2563EB]/40"
              >
                <p className="text-[11px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Balanced Two-Column Design */}
          <motion.div
            variants={clipRevealVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView={prefersReducedMotion ? undefined : 'visible'}
            viewport={VIEWPORT_CONFIG}
            className="mt-8 grid gap-8 lg:grid-cols-12"
          >
            {/* Left Column: Introduction & Career Goals */}
            <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/90 p-6 backdrop-blur-xs sm:p-8 lg:col-span-7">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Professional Introduction
                </h3>
                {aboutData.introduction.map((para, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-[var(--text-secondary)]"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--text-primary)]">
                  <Target className="h-4.5 w-4.5 text-[#2563EB]" />
                  <h4>Career Goals</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {aboutData.careerGoals}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                  <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>Bharatpur, Rajasthan, India · Open to Remote &amp; On-site Roles</span>
                </div>
              </div>
            </div>

            {/* Right Column: Education & Technical Interests */}
            <div className="space-y-6 lg:col-span-5">
              {educationTimeline.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/90 p-6 backdrop-blur-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DBEAFE] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#60A5FA]">
                        Education
                      </p>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        {edu.degree} — {edu.field}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                    {edu.institution} · {edu.university}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">
                      {edu.duration}
                    </span>
                    <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/90 p-6">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-4.5 w-4.5 text-[#2563EB]" />
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    Technical &amp; Development Interests
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {[...aboutData.technicalInterests.slice(0, 2), ...aboutData.developmentInterests.slice(0, 2)].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionTransition>

      {/* ==================== 3. SKILLS SECTION ==================== */}
      <SectionTransition id="skills">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            eyebrow="Technical Stack"
            title="Skills & Interactive Tech Stack"
            highlightWords={['Interactive', 'Tech']}
            subtitle="Technologies, frameworks, AI/ML workflows, and engineering tools I work with."
          />

          <div className="mt-12 space-y-8">
            {skillCategories.map((category) => (
              <motion.div
                key={category.id}
                variants={clipRevealVariants}
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView={prefersReducedMotion ? undefined : 'visible'}
                viewport={VIEWPORT_CONFIG}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/90 p-6 backdrop-blur-xs sm:p-8"
              >
                <div className="border-b border-[var(--border)] pb-4">
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {category.description}
                  </p>
                </div>

                <motion.div
                  variants={staggerContainerVariants}
                  custom={0.08}
                  initial={prefersReducedMotion ? false : 'hidden'}
                  whileInView={prefersReducedMotion ? undefined : 'visible'}
                  viewport={VIEWPORT_CONFIG}
                  className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                >
                  {category.skills.map((skill) => (
                    <motion.div
                      key={`${category.id}-${skill.name}`}
                      variants={staggerItemVariants}
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="group flex items-center gap-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3.5 transition-all duration-200 hover:border-[#2563EB]/45 hover:bg-[var(--bg-primary)] hover:shadow-[0_10px_25px_-12px_rgba(37,99,235,0.28)]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE]/70 text-[#2563EB] transition-transform duration-200 group-hover:scale-110 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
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
        </div>
      </SectionTransition>

      {/* ==================== 4. PROJECTS SECTION ==================== */}
      <SectionTransition id="projects">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Projects"
            highlightWords={['Projects']}
            subtitle="Full-stack web applications, open-source contributions, and AI-powered developer tools."
          />

          <motion.div
            variants={staggerContainerVariants}
            custom={0.16}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView={prefersReducedMotion ? undefined : 'visible'}
            viewport={VIEWPORT_CONFIG}
            className="mt-12 grid gap-8 lg:grid-cols-2"
          >
            {projectsData.map((project) => (
              <ProjectCard3D
                key={project.id}
                project={project}
                onOpenDetails={setSelectedProject}
              />
            ))}
          </motion.div>
        </div>
      </SectionTransition>

      {/* ==================== 5. EXPERIENCE SECTION ==================== */}
      <SectionTransition id="experience">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            eyebrow="Experience"
            title="Internships & Engineering Experience"
            highlightWords={['Engineering', 'Experience']}
            subtitle="Hands-on full-stack, open-source, and AI/ML engineering contributions."
          />

          <div ref={timelineRef} className="relative mt-12 pl-6 sm:pl-10">
            {/* Static track */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-[2px] bg-[var(--border)]"
            />
            {/* Animated electric-blue vertical progress line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: prefersReducedMotion ? 1 : smoothTimelineScale }}
              className="absolute top-2 bottom-2 left-0 w-[2px] origin-top bg-[#2563EB]"
            />

            <div className="space-y-8">
              {experienceTimeline.map((exp, idx) => {
                const desktopOffset = idx % 2 === 0 ? -42 : 42;
                const cardInitial = prefersReducedMotion
                  ? false
                  : isDesktop
                    ? { opacity: 0, x: desktopOffset, y: 12 }
                    : { opacity: 0, y: 32 };

                return (
                  <motion.article
                    key={exp.id}
                    initial={cardInitial}
                    whileInView={
                      prefersReducedMotion ? undefined : { opacity: 1, x: 0, y: 0 }
                    }
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.62, delay: idx * 0.1, ease: easeCurve }}
                    className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/90 p-6 shadow-xs backdrop-blur-xs transition-all duration-200 hover:border-[#2563EB]/35 hover:shadow-md sm:p-8"
                  >
                    <motion.span
                      initial={prefersReducedMotion ? { scale: 1 } : { scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{ type: 'spring', stiffness: 360, damping: 22, delay: 0.1 }}
                      className="absolute -left-[31px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] ring-4 ring-[var(--bg-primary)] sm:-left-[47px]"
                    />

                    <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start">
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                          <Briefcase className="h-3.5 w-3.5" />
                          <span>{exp.organization}</span>
                        </div>
                        <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                          {exp.role}
                        </h3>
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
                      <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#DBEAFE]/70 px-3 py-1.5 text-xs font-semibold text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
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
                );
              })}
            </div>
          </div>
        </div>
      </SectionTransition>

      {/* ==================== 6. CERTIFICATIONS SECTION ==================== */}
      <SectionTransition id="certifications">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications & Coursework"
            highlightWords={['Certifications']}
            subtitle="Verified technical certifications in Artificial Intelligence, Python, and C++."
          />

          <motion.div
            variants={staggerContainerVariants}
            custom={0.12}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView={prefersReducedMotion ? undefined : 'visible'}
            viewport={VIEWPORT_CONFIG}
            className="mt-12 grid gap-6 md:grid-cols-2"
          >
            {certificationsData.map((cert) => (
              <motion.article
                key={cert.id}
                variants={staggerItemVariants}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/90 p-6 shadow-xs backdrop-blur-xs transition-all duration-200 hover:border-[#2563EB]/40 hover:shadow-[0_14px_32px_-16px_rgba(37,99,235,0.25)] sm:p-7"
              >
                <div>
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
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DBEAFE]/70 text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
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

                  <h3 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    {cert.title}
                  </h3>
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
        </div>
      </SectionTransition>

      {/* ==================== 7. CONTACT SECTION ==================== */}
      <SectionTransition id="contact">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            eyebrow="Contact"
            title={contactConfig.heading}
            highlightWords={['Great', 'Together']}
            subtitle={contactConfig.description}
          />

          <motion.div
            variants={fadeUpVariants}
            custom={0.18}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView={prefersReducedMotion ? undefined : 'visible'}
            viewport={VIEWPORT_CONFIG}
            className="mt-12 grid gap-8 lg:grid-cols-12"
          >
            {/* Contact Information */}
            <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/90 p-6 backdrop-blur-xs sm:p-8 lg:col-span-5">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Contact Information
              </h3>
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
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/90 p-6 backdrop-blur-xs sm:p-8 lg:col-span-7">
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
                      className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] transition-all duration-200 placeholder:text-[var(--text-secondary)]/60 focus:border-[#2563EB] focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-4 focus:ring-[#2563EB]/15"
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
                      className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] transition-all duration-200 placeholder:text-[var(--text-secondary)]/60 focus:border-[#2563EB] focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-4 focus:ring-[#2563EB]/15"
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
                    className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] transition-all duration-200 placeholder:text-[var(--text-secondary)]/60 focus:border-[#2563EB] focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-4 focus:ring-[#2563EB]/15"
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
                    className="mt-1.5 w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] transition-all duration-200 placeholder:text-[var(--text-secondary)]/60 focus:border-[#2563EB] focus:bg-[var(--bg-primary)] focus:outline-none focus:ring-4 focus:ring-[#2563EB]/15"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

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

                <Magnetic strength={0.2}>
                  <button
                    type="submit"
                    disabled={status.type === 'submitting'}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-[0_12px_28px_-10px_rgba(37,99,235,0.55)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </Magnetic>
              </form>
            </div>
          </motion.div>
        </div>
      </SectionTransition>

      {/* In-Page Project Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
