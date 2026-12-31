/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Printer,
  Search,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  HIGHLIGHT_METRICS,
  MARQUEE_ITEMS,
  POSITIONS,
  PROFILE,
  PROJECTS,
  RELEVANT_COURSES,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';
import { AnimatedCounter } from './components/AnimatedCounter';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ProjectModal } from './components/ProjectModal';

const NAV_LINKS = [
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

type ProjectFilter = 'Highlights' | 'All' | ProjectCategory;

const PROJECT_FILTERS: ProjectFilter[] = [
  'Highlights',
  'All',
  'AI / ML',
  'FinTech',
  'Analytics',
  'Full Stack',
];

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    className="mb-10 pb-4 border-b border-[#141414]"
  >
    <h2 className="font-serif italic text-4xl sm:text-5xl text-[#141414] leading-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="font-mono text-xs text-[#141414]/60 mt-2">{subtitle}</p>
    )}
  </motion.div>
);

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('education');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  // Experience accordion state (first two open by default)
  const [expandedExps, setExpandedExps] = useState<string[]>([
    EXPERIENCES[0].id,
    EXPERIENCES[1].id,
  ]);

  // Project filter, search & modal state
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('Highlights');
  const [projectQuery, setProjectQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Interactive skill explorer state
  const [activeSkillGroup, setActiveSkillGroup] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Contact copy feedback & print guide
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);

  // Global scroll progress bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Scroll-linked timeline rail inside Experience section
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const timelineScaleY = useSpring(
    useTransform(timelineProgress, [0, 1], [0, 1]),
    { stiffness: 200, damping: 28 }
  );

  // Rotate hero discipline line
  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  // Track active navigation section on scroll
  useEffect(() => {
    const elements = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleExperience = (id: string) => {
    setExpandedExps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedExps.length === EXPERIENCES.length;
  const toggleAllExperiences = () => {
    setExpandedExps(allExpanded ? [] : EXPERIENCES.map((e) => e.id));
  };

  // Filtered projects memo
  const filteredProjects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesFilter =
        projectFilter === 'All'
          ? true
          : projectFilter === 'Highlights'
            ? Boolean(project.featured)
            : project.categories.includes(projectFilter);

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        (project.subtitle ?? '').toLowerCase().includes(q)
      );
    });
  }, [projectFilter, projectQuery]);

  // Skills filter & cross-reference matches
  const visibleSkillGroups = useMemo(() => {
    if (activeSkillGroup === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((group) => group.id === activeSkillGroup);
  }, [activeSkillGroup]);

  const skillMatches = useMemo(() => {
    if (!selectedSkill) return { projects: [], experiences: [] };
    const needle = selectedSkill.toLowerCase();

    const matchedProjects = PROJECTS.filter((p) => {
      const haystack = [
        p.title,
        p.description,
        ...(p.bulletPoints ?? []),
        ...p.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });

    const matchedExperiences = EXPERIENCES.filter((e) => {
      const haystack = [
        e.role,
        e.company,
        e.focus,
        ...e.bullets,
        ...e.skills,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });

    return { projects: matchedProjects, experiences: matchedExperiences };
  }, [selectedSkill]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: open mailto if clipboard API unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handlePrintResume = () => {
    setShowPrintModal(true);
    window.setTimeout(() => {
      window.print();
    }, 350);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0] relative">
        {/* Top Bar (Strict 3-zone contract) */}
        <header className="fixed top-0 inset-x-0 z-40 bg-[#E4E3E0]/92 backdrop-blur-md border-b border-[#141414] print:hidden">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-element Brand Wordmark */}
            <a
              href="#top"
              className="font-mono font-bold text-lg tracking-tight whitespace-nowrap shrink-0 hover:text-[#c75b0e] transition-colors"
            >
              {PROFILE.brand}
            </a>

            {/* Zone 2: 5 single-line nav links with animated active underline */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-xs font-mono"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeNav === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#141414] font-semibold'
                        : 'text-[#141414]/65 hover:text-[#141414]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-underline"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#F27D26]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: 1 primary action (plus mobile menu toggle) */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={RESUME_PDF_PATH}
                download="Bhupendra_Kumar_Sahu_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#141414] text-[#E4E3E0] font-mono text-xs hover:bg-[#F27D26] hover:text-[#141414] transition-colors whitespace-nowrap shrink-0"
              >
                Resume <Download size={14} />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden p-2 border border-[#141414] hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Scroll Progress Hairline */}
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-[2px] bg-[#F27D26] w-full"
          />

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.16 }}
                aria-label="Mobile navigation"
                className="md:hidden border-t border-[#141414] bg-[#E4E3E0] px-6 py-4 flex flex-col gap-3 font-mono text-sm"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2 border-b border-[#141414]/10 flex items-center justify-between ${
                      activeNav === link.id ? 'font-semibold text-[#c75b0e]' : ''
                    }`}
                  >
                    {link.label}
                    <ChevronRight size={15} />
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* Screen Presentation */}
        <div id="top" className="print:hidden">
          {/* Split Hero Section */}
          <section className="relative pt-28 sm:pt-32 pb-16 px-6 arch-grid border-b border-[#141414]/20">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Column: Oversized Typographic Hierarchy */}
                <div className="lg:col-span-7 flex flex-col justify-between py-2">
                  <div>
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="font-mono text-xs text-[#141414]/70 mb-5"
                    >
                      {PROFILE.trackLine}
                    </motion.p>

                    <motion.h1
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                      className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[0.98] text-[#141414] [text-wrap:balance] mb-6"
                    >
                      Bhupendra Kumar Sahu
                    </motion.h1>

                    {/* Rotating Discipline Subtitle */}
                    <div className="h-9 flex items-center mb-6 overflow-hidden">
                      <span className="font-serif italic text-xl sm:text-2xl text-[#141414]/75 mr-2">
                        Building
                      </span>
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={PROFILE.roles[roleIndex]}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -14 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="font-serif italic text-xl sm:text-2xl text-[#c75b0e] font-semibold"
                        >
                          {PROFILE.roles[roleIndex]}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    <motion.p
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.14 }}
                      className="text-base sm:text-lg max-w-xl text-[#141414]/80 leading-relaxed mb-8"
                    >
                      Dual-degree undergraduate at <strong>IIT Madras</strong> and{' '}
                      <strong>SSTC</strong> crafting ML pipelines, GenAI applications,
                      and full-stack web products with Python, Node.js, and Google Cloud.
                    </motion.p>
                  </div>

                  {/* Primary Action Row */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="flex flex-wrap items-center gap-3"
                  >
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 bg-[#141414] text-[#E4E3E0] px-6 py-3.5 font-mono text-xs font-medium hover:bg-[#F27D26] hover:text-[#141414] transition-colors whitespace-nowrap shrink-0"
                    >
                      Explore Projects <ArrowUpRight size={15} />
                    </a>
                    <button
                      type="button"
                      onClick={handlePrintResume}
                      className="inline-flex items-center gap-2 border border-[#141414] bg-[#E4E3E0]/80 hover:bg-[#141414] hover:text-[#E4E3E0] px-5 py-3.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Print View <Printer size={14} />
                    </button>
                    <div className="flex items-center gap-1 ml-1">
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="p-3 hover:text-[#c75b0e] transition-colors"
                      >
                        <Github size={18} />
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="p-3 hover:text-[#c75b0e] transition-colors"
                      >
                        <Linkedin size={18} />
                      </a>
                      <a
                        href={PROFILE.leetcode}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LeetCode"
                        className="p-3 hover:text-[#c75b0e] transition-colors"
                      >
                        <Code2 size={18} />
                      </a>
                    </div>
                  </motion.div>
                </div>

                {/* Right Column: Interactive Profile Terminal */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <InteractiveTerminal />
                </motion.div>
              </div>

              {/* Full-Width Key Highlights Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-10 border-t border-[#141414]">
                {HIGHLIGHT_METRICS.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.22 + idx * 0.06 }}
                    className="space-y-1"
                  >
                    <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141414]">
                      <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                    </div>
                    <div className="text-sm font-semibold text-[#141414]">
                      {metric.label}
                    </div>
                    <div className="font-mono text-xs text-[#141414]/60">
                      {metric.detail}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Editorial Marquee Ribbon */}
          <div className="marquee-wrapper border-b border-[#141414] bg-[#141414] text-[#E4E3E0] py-3.5 overflow-hidden select-none">
            <div className="animate-marquee items-center font-mono text-xs tracking-wide">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
                (item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-6 px-6 whitespace-nowrap">
                    <span>{item}</span>
                    <span className="text-[#F27D26]" aria-hidden="true">
                      /
                    </span>
                  </span>
                )
              )}
            </div>
          </div>

          {/* Main Content Sections */}
          <main className="max-w-7xl mx-auto px-6 py-24 space-y-28">
            {/* Education & Scholastic Achievements */}
            <section id="education" className="space-y-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                <div className="lg:col-span-4">
                  <SectionHeading title="Education" subtitle="Dual-degree academic track" />
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {EDUCATION.map((edu, idx) => (
                    <motion.div
                      key={edu.institute}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35, delay: idx * 0.08 }}
                      whileHover={{ y: -4 }}
                      className="border border-[#141414] bg-[#ECEBE8] p-6 flex flex-col justify-between transition-colors hover:bg-[#141414] hover:text-[#E4E3E0] group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#141414]/65 group-hover:text-white/65 mb-5 tabular-nums">
                          <span>{edu.period}</span>
                          <span className="font-semibold text-[#c75b0e] group-hover:text-[#F27D26]">
                            CPI {edu.cpi}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold tracking-tight mb-2">
                          {edu.degree}
                        </h3>
                        <p className="text-sm text-[#141414]/75 group-hover:text-white/75">
                          {edu.institute}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-current/15 font-mono text-xs opacity-65">
                        {edu.status}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Scholastic Achievements */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                <div className="lg:col-span-4">
                  <SectionHeading
                    title="Achievements"
                    subtitle="Research, cloud & hackathon honors"
                  />
                </div>
                <div className="lg:col-span-8 divide-y divide-[#141414]/20 border-t border-b border-[#141414]">
                  {ACHIEVEMENTS.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 hover:bg-[#141414]/[0.04] px-3 -mx-3 transition-colors"
                    >
                      <div className="sm:col-span-1 font-mono text-xs text-[#c75b0e] font-semibold pt-1 tabular-nums">
                        0{idx + 1}.
                      </div>
                      <div className="sm:col-span-11">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
                          <h3 className="font-bold text-base text-[#141414]">
                            {item.title}
                          </h3>
                          <span className="text-[#141414]/40" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono text-xs text-[#141414]/65">
                            {item.org}
                          </span>
                        </div>
                        <p className="text-sm text-[#141414]/75 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Experience Section with Scroll-Linked Progress Line & Accordion */}
            <section id="experience" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4">
                <SectionHeading
                  title="Experience"
                  subtitle="Click any role to expand or collapse details"
                />
                <button
                  type="button"
                  onClick={toggleAllExperiences}
                  className="font-mono text-xs px-4 py-2 border border-[#141414] hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors cursor-pointer"
                >
                  {allExpanded ? 'Collapse all' : 'Expand all'}
                </button>
              </div>

              <div ref={timelineRef} className="lg:col-span-8 relative pl-8 space-y-6">
                {/* Base hairline track */}
                <div
                  aria-hidden="true"
                  className="absolute left-2 top-2 bottom-2 w-px bg-[#141414]/20"
                />
                {/* Scroll-animated progress track */}
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: timelineScaleY, transformOrigin: '50% 0%' }}
                  className="absolute left-2 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[#F27D26]"
                />

                {EXPERIENCES.map((exp) => {
                  const isOpen = expandedExps.includes(exp.id);
                  return (
                    <div key={exp.id} className="relative">
                      {/* Node marker */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[29px] top-6 w-3 h-3 rounded-full border border-[#141414] transition-colors ${
                          isOpen ? 'bg-[#F27D26]' : 'bg-[#E4E3E0]'
                        }`}
                      />

                      <div className="border border-[#141414] bg-[#ECEBE8] transition-colors">
                        <button
                          type="button"
                          onClick={() => toggleExperience(exp.id)}
                          aria-expanded={isOpen}
                          className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-[#141414]/[0.04] transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#141414]/60 mb-1.5 tabular-nums">
                              <span>{exp.date}</span>
                              <span aria-hidden="true">·</span>
                              <span>{exp.type}</span>
                            </div>
                            <h3 className="text-xl font-bold tracking-tight text-[#141414]">
                              {exp.role}
                            </h3>
                            <p className="text-sm font-medium text-[#c75b0e] mt-0.5">
                              {exp.company}
                            </p>
                          </div>
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="p-1.5 shrink-0 text-[#141414]/70"
                          >
                            <ChevronDown size={18} />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#141414]/15">
                                <p className="font-mono text-xs text-[#141414]/60 mb-4 pt-3">
                                  {exp.focus}
                                </p>
                                <ul className="space-y-2 text-sm text-[#141414]/85 list-disc list-inside leading-relaxed mb-4">
                                  {exp.bullets.map((bullet, bIdx) => (
                                    <li key={bIdx}>{bullet}</li>
                                  ))}
                                </ul>
                                <p className="font-mono text-xs text-[#141414]/60">
                                  {exp.skills.join(' · ')}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Projects Showcase (Filters + Live Search + Modal Lightbox) */}
            <section id="projects">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-4 border-b border-[#141414]">
                <div>
                  <h2 className="font-serif italic text-4xl sm:text-5xl text-[#141414]">
                    Projects
                  </h2>
                  <p className="font-mono text-xs text-[#141414]/60 mt-2">
                    Filter by domain, search technologies, or click any card for details
                  </p>
                </div>

                {/* Live Search Input */}
                <div className="relative w-full lg:w-72">
                  <Search
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#141414]/50 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={projectQuery}
                    onChange={(e) => setProjectQuery(e.target.value)}
                    placeholder="Search projects or stack..."
                    aria-label="Search projects or technologies"
                    className="w-full pl-10 pr-9 py-2.5 bg-[#ECEBE8] border border-[#141414] font-mono text-xs text-[#141414] placeholder:text-[#141414]/45 focus:outline-none focus:ring-2 focus:ring-[#F27D26]"
                  />
                  {projectQuery && (
                    <button
                      type="button"
                      onClick={() => setProjectQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#141414]/55 hover:text-[#141414] cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* Filter Tabs with Animated layoutId */}
              <div
                className="flex flex-wrap items-center gap-2 mb-10"
                role="tablist"
                aria-label="Project categories"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isActive = projectFilter === filter;
                  const count =
                    filter === 'All'
                      ? PROJECTS.length
                      : filter === 'Highlights'
                        ? PROJECTS.filter((p) => p.featured).length
                        : PROJECTS.filter((p) => p.categories.includes(filter)).length;

                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setProjectFilter(filter)}
                      className={`relative px-4 py-2 font-mono text-xs border border-[#141414] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#E4E3E0]'
                          : 'text-[#141414] bg-transparent hover:bg-[#141414]/10'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="project-filter-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#141414]"
                        />
                      )}
                      <span className="relative z-10 tabular-nums">
                        {filter} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Projects Grid */}
              {filteredProjects.length === 0 ? (
                <div className="border border-[#141414] bg-[#ECEBE8] p-12 text-center">
                  <p className="text-base font-medium mb-2">
                    No projects match “{projectQuery}”
                  </p>
                  <p className="font-mono text-xs text-[#141414]/60 mb-5">
                    Try another keyword or reset the active filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProjectQuery('');
                      setProjectFilter('All');
                    }}
                    className="px-5 py-2.5 bg-[#141414] text-[#E4E3E0] font-mono text-xs hover:bg-[#F27D26] hover:text-[#141414] transition-colors cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <motion.div
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => (
                      <motion.article
                        key={project.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ y: -5 }}
                        onClick={() => setSelectedProject(project)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedProject(project);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label={`Open details for ${project.title}`}
                        className="group border border-[#141414] bg-[#ECEBE8] hover:bg-[#141414] hover:text-[#E4E3E0] p-6 flex flex-col h-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D26]"
                      >
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div className="font-mono text-xs text-[#141414]/60 group-hover:text-white/60 tabular-nums">
                            {project.date}
                            {project.subtitle && (
                              <span className="block text-[#c75b0e] group-hover:text-[#F27D26] mt-0.5">
                                {project.subtitle}
                              </span>
                            )}
                          </div>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${project.title} repository on GitHub`}
                            className="p-1.5 text-[#141414]/65 group-hover:text-white hover:text-[#F27D26] transition-colors shrink-0"
                          >
                            <ArrowUpRight size={17} />
                          </a>
                        </div>

                        <h3 className="text-xl font-bold tracking-tight mb-2">
                          {project.title}
                        </h3>

                        {project.impact && (
                          <p className="font-mono text-xs text-[#c75b0e] group-hover:text-[#F27D26] mb-3">
                            {project.impact}
                          </p>
                        )}

                        <p className="text-sm text-[#141414]/80 group-hover:text-white/80 leading-relaxed mb-6 flex-grow">
                          {project.description}
                        </p>

                        <div className="pt-4 border-t border-current/15 flex items-center justify-between gap-3">
                          <p className="font-mono text-[11px] opacity-65 truncate">
                            {project.tags.slice(0, 4).join(' · ')}
                          </p>
                          <span className="font-mono text-[11px] font-semibold shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                            Details →
                          </span>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </section>

            {/* Interactive Skills Explorer */}
            <section id="skills">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-4 border-b border-[#141414]">
                <div>
                  <h2 className="font-serif italic text-4xl sm:text-5xl text-[#141414]">
                    Technical Skills
                  </h2>
                  <p className="font-mono text-xs text-[#141414]/60 mt-2">
                    Select any skill to see related projects and experience
                  </p>
                </div>

                {/* Group selector */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveSkillGroup('all')}
                    className={`px-3 py-1.5 font-mono text-xs border border-[#141414] cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                      activeSkillGroup === 'all'
                        ? 'bg-[#141414] text-[#E4E3E0]'
                        : 'hover:bg-[#141414]/10'
                    }`}
                  >
                    All domains
                  </button>
                  {SKILL_GROUPS.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveSkillGroup(group.id)}
                      className={`px-3 py-1.5 font-mono text-xs border border-[#141414] cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                        activeSkillGroup === group.id
                          ? 'bg-[#141414] text-[#E4E3E0]'
                          : 'hover:bg-[#141414]/10'
                      }`}
                    >
                      {group.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleSkillGroups.map((group) => (
                  <motion.div
                    layout
                    key={group.id}
                    className="border border-[#141414] bg-[#ECEBE8] p-6"
                  >
                    <h3 className="font-mono text-xs font-bold text-[#c75b0e] mb-4">
                      {group.title}
                    </h3>
                    <div className="flex flex-wrap gap-x-2 gap-y-2.5">
                      {group.skills.map((skill) => {
                        const isSelected = selectedSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() =>
                              setSelectedSkill((prev) => (prev === skill ? null : skill))
                            }
                            className={`font-mono text-xs px-2.5 py-1 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              isSelected
                                ? 'bg-[#141414] text-[#E4E3E0] border-[#141414]'
                                : 'bg-[#E4E3E0] text-[#141414] border-[#141414]/25 hover:border-[#141414]'
                            }`}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Dynamic Skill Cross-Reference Drawer */}
              <AnimatePresence>
                {selectedSkill && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 border border-[#141414] bg-[#141414] text-[#E4E3E0] p-6"
                  >
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/15 mb-4">
                      <h4 className="text-lg font-bold">
                        Where I use <span className="text-[#F27D26]">{selectedSkill}</span>
                      </h4>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(null)}
                        aria-label="Clear selected skill"
                        className="p-1.5 text-white/70 hover:text-white cursor-pointer"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    {skillMatches.projects.length === 0 &&
                    skillMatches.experiences.length === 0 ? (
                      <p className="font-mono text-xs text-white/65">
                        Part of my core technical toolkit applied across coursework, labs, and production deployments.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                        {skillMatches.projects.length > 0 && (
                          <div>
                            <p className="font-mono text-xs text-[#F27D26] mb-2">
                              Projects ({skillMatches.projects.length})
                            </p>
                            <div className="space-y-1.5">
                              {skillMatches.projects.map((p) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => setSelectedProject(p)}
                                  className="block w-full text-left py-1.5 px-2 hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                  <span className="font-semibold">{p.title}</span>
                                  <span className="text-white/50 ml-2 font-mono text-xs">
                                    {p.date}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {skillMatches.experiences.length > 0 && (
                          <div>
                            <p className="font-mono text-xs text-[#F27D26] mb-2">
                              Experience ({skillMatches.experiences.length})
                            </p>
                            <div className="space-y-1.5">
                              {skillMatches.experiences.map((e) => (
                                <div key={e.id} className="py-1.5 px-2">
                                  <span className="font-semibold">{e.role}</span>
                                  <span className="text-white/60 ml-2 font-mono text-xs">
                                    {e.company}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* Positions of Responsibility & Relevant Courses */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <SectionHeading
                  title="Leadership"
                  subtitle="Positions of responsibility"
                />
                <div className="space-y-6">
                  {POSITIONS.map((pos) => (
                    <motion.div
                      key={pos.role}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.3 }}
                      className="border border-[#141414] bg-[#ECEBE8] p-6"
                    >
                      <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                        <h3 className="font-bold text-lg">{pos.role}</h3>
                        <span className="font-mono text-xs text-[#141414]/60 tabular-nums">
                          {pos.date}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-[#c75b0e] mb-4">
                        {pos.org}
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#141414]/80 list-disc list-inside leading-relaxed">
                        {pos.bullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <SectionHeading
                  title="Relevant Courses"
                  subtitle="Completed & ongoing specialization coursework"
                />
                <div className="divide-y divide-[#141414]/15 border-t border-b border-[#141414]">
                  {RELEVANT_COURSES.map((course) => (
                    <div
                      key={course.name}
                      className="py-3.5 flex items-center justify-between gap-4 hover:bg-[#141414]/[0.03] px-2 -mx-2 transition-colors"
                    >
                      <span className="text-sm font-medium">{course.name}</span>
                      <span
                        className={`font-mono text-xs shrink-0 ${
                          course.ongoing ? 'text-[#c75b0e] font-semibold' : 'text-[#141414]/45'
                        }`}
                      >
                        {course.ongoing ? 'Ongoing' : 'Completed'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="border-t border-[#141414] pt-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7">
                  <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.02] mb-6 [text-wrap:balance]">
                    Let’s build something intelligent.
                  </h2>
                  <p className="text-base text-[#141414]/75 max-w-lg mb-8 leading-relaxed">
                    Open to internships, research collaborations, and engineering roles
                    across Machine Learning, Generative AI, Full-Stack Development, and Data Analytics.
                  </p>

                  {/* Copy Email Row */}
                  <div className="flex flex-wrap items-center gap-3 mb-8">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#141414] text-[#E4E3E0] font-mono text-xs hover:bg-[#F27D26] hover:text-[#141414] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail size={15} />
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 px-4 py-3 border border-[#141414] bg-[#ECEBE8] hover:bg-[#141414] hover:text-[#E4E3E0] font-mono text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <AnimatePresence mode="wait">
                        {copiedEmail ? (
                          <motion.span
                            key="copied"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="inline-flex items-center gap-1.5"
                          >
                            <Check size={14} /> Copied
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            className="inline-flex items-center gap-1.5"
                          >
                            <Copy size={14} /> Copy email
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>

                  {/* Profile Links */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs border border-[#141414] bg-[#ECEBE8] px-4 py-2.5 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors"
                    >
                      <Linkedin size={14} /> LinkedIn
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs border border-[#141414] bg-[#ECEBE8] px-4 py-2.5 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors"
                    >
                      <Github size={14} /> GitHub
                    </a>
                    <a
                      href={PROFILE.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs border border-[#141414] bg-[#ECEBE8] px-4 py-2.5 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors"
                    >
                      <Code2 size={14} /> LeetCode
                    </a>
                  </div>
                </div>

                {/* Editorial Statement Card */}
                <div className="lg:col-span-5 bg-[#141414] text-[#E4E3E0] p-8 sm:p-10 border border-[#141414]">
                  <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-white/95 mb-6">
                    “Data is raw potential. Thoughtful engineering turns pipelines into decisions.”
                  </p>
                  <div className="pt-5 border-t border-white/15 flex items-center justify-between font-mono text-xs text-white/60">
                    <span>Bhupendra Kumar Sahu</span>
                    <span className="tabular-nums">2026</span>
                  </div>
                </div>
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="px-6 py-8 border-t border-[#141414]/15">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-xs text-[#141414]/55">
              <span>© 2026 Bhupendra Kumar Sahu</span>
              <span>IIT Madras · SSTC</span>
            </div>
          </footer>
        </div>

        {/* Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Print Layout (1-page resume, phone & location omitted) */}
        <div className="hidden print:block bg-white text-black p-8 font-sans max-w-[21cm] mx-auto leading-normal text-xs">
          <div className="border-b-2 border-black pb-4 mb-4 flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-bold uppercase tracking-tight">
                {PROFILE.name}
              </h1>
              <p className="text-[#c75b0e] font-semibold text-sm font-mono">
                Computer Science &amp; Engineering | Data Science
              </p>
              <p className="text-[10px] font-mono text-black/70">
                Minors: AI &amp; Machine Learning / Robotics
              </p>
            </div>
            <div className="text-right font-mono text-[10px] space-y-0.5 text-black/80">
              <div>{PROFILE.email}</div>
              <div>linkedin.com/in/bhupendra-sahu-4aa30430b</div>
              <div>github.com/Bhupendra-glitch</div>
              <div>leetcode.com/u/Leetbhupendracode</div>
            </div>
          </div>

          <div className="mb-4">
            <h2 className="text-sm font-bold uppercase border-b border-black pb-1 mb-2 text-[#c75b0e]">
              Education
            </h2>
            <div className="space-y-1.5">
              {EDUCATION.map((edu) => (
                <div key={edu.institute} className="flex justify-between font-semibold">
                  <div>
                    {edu.degree} — {edu.institute}
                  </div>
                  <span className="font-normal text-[10px] tabular-nums">
                    {edu.period} | CPI: {edu.cpi}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h2 className="text-sm font-bold uppercase border-b border-black pb-1 mb-2 text-[#c75b0e]">
              Scholastic Achievements
            </h2>
            <ul className="list-disc list-inside space-y-0.5 text-black/85">
              {ACHIEVEMENTS.map((ach) => (
                <li key={ach.title}>
                  <span className="font-semibold">{ach.title}:</span> {ach.description}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h2 className="text-sm font-bold uppercase border-b border-black pb-1 mb-2 text-[#c75b0e]">
              Work Experience
            </h2>
            <div className="space-y-2.5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between font-semibold">
                    <div>
                      {exp.role}{' '}
                      <span className="font-normal text-black/60">| {exp.company}</span>
                    </div>
                    <span className="font-normal text-[10px]">{exp.date}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-0.5 text-black/80 pl-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-tight">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h2 className="text-sm font-bold uppercase border-b border-black pb-1 mb-2 text-[#c75b0e]">
              Featured Projects
            </h2>
            <div className="space-y-2">
              {PROJECTS.filter((p) => p.featured).map((project) => (
                <div key={project.id}>
                  <div className="flex justify-between font-semibold">
                    <div>{project.title}</div>
                    <span className="font-normal text-[10px]">{project.date}</span>
                  </div>
                  <p className="text-black/80 pl-2">{project.description}</p>
                  <div className="text-[9px] font-mono text-black/60 pl-2">
                    Tools: {project.tags.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase border-b border-black pb-1 mb-2 text-[#c75b0e]">
              Technical Skills
            </h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-black/90">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="flex justify-between gap-2">
                  <span className="font-bold shrink-0">{group.title}:</span>
                  <span className="text-right text-black/75">
                    {group.skills.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Print Guide Dialog */}
        <AnimatePresence>
          {showPrintModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrintModal(false)}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#141414]/70 backdrop-blur-sm print:hidden"
            >
              <motion.div
                initial={{ scale: 0.94, y: 16 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 10 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#E4E3E0] border border-[#141414] p-8 max-w-md relative"
              >
                <h3 className="font-serif italic text-2xl mb-3">
                  Save clean PDF resume
                </h3>
                <p className="text-sm text-[#141414]/80 mb-6 leading-relaxed">
                  Select <strong>“Save as PDF”</strong> in your print dialog and enable{' '}
                  <strong>“Background graphics”</strong> for the formatted one-page layout.
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="bg-[#141414] text-[#E4E3E0] px-5 py-2.5 font-mono text-xs hover:bg-[#F27D26] hover:text-[#141414] transition-colors cursor-pointer"
                  >
                    Print again
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPrintModal(false)}
                    className="border border-[#141414] px-5 py-2.5 font-mono text-xs hover:bg-[#141414]/10 transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
