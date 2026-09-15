import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Download, ArrowRight, Github, Linkedin } from 'lucide-react';
import { TechBadge } from '../ui/TechBadge';

const titles = [
  'Software Developer – SDE I',
  'Full Stack Developer',
  'React.js & Next.js 14 Specialist',
  'MERN & Headless CMS Engineer',
];

// Reference site spring easing
const SPRING = [0.22, 1, 0.36, 1] as const;

// heroFadeUp — matches reference site exactly
const heroFadeUp: Variants = {
  hidden: { opacity: 0, filter: 'blur(8px)', y: 72 },
  show: (delay: number = 0) => ({
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: {
      duration: 1.1,
      ease: SPRING,
      delay,
      filter: { duration: 0.9, delay },
    },
  }),
};

// Float animation for photo
const floatVariants: Variants = {
  animate: {
    y: [0, -14, 0],
    transition: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
  },
};

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < currentTitle.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentTitle.slice(0, displayText.length + 1));
      }, 48);
    } else if (!isDeleting && displayText.length === currentTitle.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentTitle.slice(0, displayText.length - 1));
      }, 24);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/BHUSHAN MAHAJAN EXP.pdf';
    link.download = 'BHUSHAN MAHAJAN EXP.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ paddingTop: 'clamp(6rem, 12vh, 9rem)', paddingBottom: 'clamp(4rem, 8vh, 6rem)' }}
    >
      <div
        className="mx-auto relative z-10 w-full"
        style={{ padding: '0 7.6vw' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center max-w-7xl mx-auto">
          {/* ── Left: Copy ── */}
          <div className="lg:col-span-7">
            {/* Eyebrow — DM Mono, reference style */}
            <motion.p
              custom={0.8}
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              className="eyebrow-label mb-6"
            >
              SDE I @ Pixel Technologies Pvt Ltd
            </motion.p>

            {/* H1 — Manrope, weight 600, tight tracking */}
            <div className="overflow-hidden mb-2">
              <motion.span
                custom={1.05}
                variants={heroFadeUp}
                initial="hidden"
                animate="show"
                className="block text-foreground dark:text-[#f2f2f5]"
                style={{
                  fontFamily: 'Manrope, system-ui, sans-serif',
                  fontSize: 'clamp(3.5rem, 8.5vw, 9rem)',
                  fontWeight: 600,
                  letterSpacing: '-0.075em',
                  lineHeight: 0.88,
                }}
              >
                Hi, I'm
              </motion.span>
            </div>
            <div className="overflow-hidden mb-6">
              <motion.span
                custom={1.28}
                variants={heroFadeUp}
                initial="hidden"
                animate="show"
                className="block gradient-text"
                style={{
                  fontFamily: 'Manrope, system-ui, sans-serif',
                  fontSize: 'clamp(3.5rem, 8.5vw, 9rem)',
                  fontWeight: 600,
                  letterSpacing: '-0.075em',
                  lineHeight: 0.88,
                }}
              >
                BHUSHAN
              </motion.span>
            </div>

            {/* Typewriter — DM Mono */}
            <motion.div
              custom={1.58}
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              className="h-10 sm:h-12 mb-6 flex items-center"
            >
              <div
                className="inline-flex items-center px-4 py-2 rounded-full border border-[rgba(190,202,255,0.25)] dark:border-[rgba(190,202,255,0.2)] bg-white/60 dark:bg-[rgba(5,8,23,0.7)] backdrop-blur-sm"
              >
                <span
                  className="text-[#4f5fff] dark:text-[#8db6ff] text-sm"
                  style={{ fontFamily: 'DM Mono, monospace', fontWeight: 500, letterSpacing: '0.04em' }}
                >
                  {'> '}{displayText}
                </span>
                <span
                  className="text-[#7a87ff] ml-0.5"
                  style={{
                    fontFamily: 'DM Mono, monospace',
                    animation: 'blink 0.7s step-end infinite',
                  }}
                >
                  _
                </span>
              </div>
            </motion.div>

            {/* Sub text — Manrope, muted */}
            <motion.p
              custom={1.88}
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              className="mb-8 max-w-[600px]"
              style={{
                color: '#c1c2cc',
                fontFamily: 'Manrope, system-ui, sans-serif',
                fontSize: 'clamp(1.05rem, 1.6vw, 1.35rem)',
                lineHeight: 1.58,
              }}
            >
              Full Stack Developer with{' '}
              <strong style={{ color: '#eef0f8', fontWeight: 600 }}>1.5+ year of production experience</strong>{' '}
              building responsive, high-performance web apps using{' '}
              <strong style={{ color: '#eef0f8', fontWeight: 600 }}>React.js, Next.js 14, TypeScript & Node.js</strong>.
            </motion.p>

            {/* CTAs — pill style */}
            <motion.div
              custom={2.4}
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              {/* Primary — gradient pill */}
              <button
                className="btn-gradient cursor-pointer flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium"
                style={{ fontFamily: 'Manrope, system-ui, sans-serif', minWidth: '180px' }}
                onClick={handleDownloadResume}
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>

              {/* Secondary — outline pill */}
              <button
                className="btn-pill-outline cursor-pointer flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium"
                style={{ fontFamily: 'Manrope, system-ui, sans-serif', minWidth: '190px' }}
                onClick={() => scrollToSection('#projects')}
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            {/* Availability + socials — DM Mono */}
            <motion.div
              custom={2.75}
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              className="flex flex-wrap items-center gap-5"
            >
              {/* Available indicator */}
              <div
                className="flex items-center gap-3"
                style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#cbd2ed' }}
              >
                <span style={{ color: '#8993b9', marginRight: '0.15rem' }}>Status</span>
                <span className="flex items-center gap-2">
                  <span
                    className="inline-block w-2 h-2 rounded-full bg-emerald-400"
                    style={{ boxShadow: '0 0 8px rgba(52,211,153,0.8)', animation: 'pulse 2s infinite' }}
                  />
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}
                    className="hover:text-[#8db6ff] transition-colors"
                    style={{ color: '#e8ecff', letterSpacing: '0.04em' }}
                  >
                    Available for Opportunities
                  </a>
                </span>
              </div>

              {/* Divider */}
              <div className="w-px h-4 bg-white/10" />

              {/* Social links */}
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Bhushan1137/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-all hover:-translate-y-0.5"
                  style={{ color: '#e8ecff', fontFamily: 'Manrope, system-ui, sans-serif', fontSize: '0.8rem', textDecoration: 'none' }}
                >
                  <span
                    className="border border-[rgba(226,232,255,0.62)] rounded-sm flex items-center justify-center"
                    style={{ width: '1.2rem', height: '1.2rem' }}
                  >
                    <Github className="w-3 h-3" />
                  </span>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/bhushan-mahajan-1137-bpm8435"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-all hover:-translate-y-0.5"
                  style={{ color: '#e8ecff', fontFamily: 'Manrope, system-ui, sans-serif', fontSize: '0.8rem', textDecoration: 'none' }}
                >
                  <span
                    className="border border-[rgba(226,232,255,0.62)] rounded-sm flex items-center justify-center"
                    style={{ width: '1.2rem', height: '1.2rem' }}
                  >
                    <Linkedin className="w-3 h-3" />
                  </span>
                  LinkedIn
                </a>
              </div>
            </motion.div>

            {/* Tech Stack — DM Mono pill tokens */}
            <motion.div
              custom={3.05}
              variants={heroFadeUp}
              initial="hidden"
              animate="show"
              className="mt-8 flex flex-wrap gap-2"
            >
              <span
                className="mr-3"
                style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#737da9' }}
              >
                Stack
              </span>
              {['React.js', 'Next.js 14', 'TypeScript', 'Node.js', 'Strapi CMS', 'AWS S3'].map((tech) => (
                <span key={tech} className="skill-token">
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Photo ── */}
          <div className="lg:col-span-5 flex justify-center items-center relative select-none">
            {/* Orb glow */}
            <div
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 40% 35%, rgba(174,112,255,0.22), rgba(55,46,155,0.1) 25%, transparent 65%)',
                filter: 'blur(2px)',
                animation: 'pulse-slow 10s infinite ease-in-out',
              }}
            />

            <motion.div
              variants={floatVariants}
              animate="animate"
              className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px] flex justify-center items-center"
            >
              <img
                src="/Bhushan_mahajan.png"
                alt="Bhushan Mahajan"
                className="w-full h-auto object-contain"
                style={{
                  filter: 'drop-shadow(0 24px 48px rgba(122,135,255,0.35))',
                  transition: 'filter 0.5s',
                }}
                loading="eager"
              />

              {/* Floating badge — Next.js */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                className="absolute -top-2 -right-2 sm:-right-4 glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2.5"
                style={{ border: '1px solid rgba(190,202,255,0.22)' }}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{ background: 'linear-gradient(135deg, #4f5fff, #7a87ff)' }}
                >
                  <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', fontWeight: 500, letterSpacing: '0.05em' }}>NX</span>
                </div>
                <div className="text-left">
                  <span
                    className="block leading-tight"
                    style={{ fontSize: '11px', fontWeight: 600, color: '#eef0f8', fontFamily: 'Manrope, system-ui, sans-serif' }}
                  >
                    Next.js 14 & React
                  </span>
                  <span
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#8db6ff' }}
                  >
                    Specialist
                  </span>
                </div>
              </motion.div>

              {/* Floating badge — 5+ Apps */}
              <motion.div
                animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute bottom-6 -left-2 sm:-left-6 glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2.5"
                style={{ border: '1px solid rgba(190,202,255,0.18)' }}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{ background: 'linear-gradient(135deg, #7a87ff, #a5b4fc)' }}
                >
                  <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', fontWeight: 500 }}>🚀</span>
                </div>
                <div className="text-left">
                  <span
                    className="block leading-tight"
                    style={{ fontSize: '11px', fontWeight: 600, color: '#eef0f8', fontFamily: 'Manrope, system-ui, sans-serif' }}
                  >
                    5+ Live Apps
                  </span>
                  <span
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#a5a6b2' }}
                  >
                    Production
                  </span>
                </div>
              </motion.div>

              {/* Available pill */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-2 right-4 glass-panel px-3 py-1.5 rounded-full flex items-center gap-2"
                style={{ border: '1px solid rgba(52,211,153,0.3)' }}
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400" style={{ boxShadow: '0 0 6px rgba(52,211,153,0.8)' }} />
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', fontWeight: 500, color: '#eef0f8', letterSpacing: '0.04em' }}>
                  Available for Opportunities
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator — DM Mono style */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 3.5, ease: SPRING }}
        className="absolute bottom-8 right-[3.7vw] z-10 hidden sm:flex"
      >
        <div
          className="flex flex-col items-center gap-4"
          style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.62rem', fontWeight: 500, letterSpacing: '0.24em', color: '#b7c0df' }}
        >
          <span
            style={{ writingMode: 'vertical-rl', textTransform: 'uppercase' }}
          >
            Scroll
          </span>
          <div
            className="w-px h-20"
            style={{
              background: 'linear-gradient(to bottom, #98bcff, rgba(152,188,255,0))',
              boxShadow: '0 0 10px rgba(115,160,255,0.8)',
              animation: 'scrollArrow 1.4s ease-in-out infinite',
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
