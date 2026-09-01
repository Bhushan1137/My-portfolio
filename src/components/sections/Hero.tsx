import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Download, ArrowRight, ChevronDown, Sparkles, Code2, Rocket, Cpu, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';

const titles = [
  'Software Developer – SDE I',
  'Full Stack Developer',
  'React.js & Next.js 14 Specialist',
  'MERN & Headless CMS Engineer',
];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.2, 1] } },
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
      }, 50);
    } else if (!isDeleting && displayText.length === currentTitle.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentTitle.slice(0, displayText.length - 1));
      }, 25);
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
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-20 flex items-center justify-center relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 text-center lg:text-left"
          >
            <motion.div variants={staggerItem}>
              <div className="section-badge inline-flex items-center gap-2 mb-6 shadow-sm">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-electric-cyan animate-pulse" />
                <span>SDE I @ Pixel Technologies Pvt Ltd</span>
              </div>
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-4 leading-[1.08] text-slate-900 dark:text-foreground"
            >
              Hi, I'm{' '}
              <span className="gradient-text block sm:inline">
                BHUSHAN MAHAJAN
              </span>
            </motion.h1>

            <motion.div
              variants={staggerItem}
              className="h-10 sm:h-12 mb-6 flex items-center justify-center lg:justify-start"
            >
              <div className="inline-flex items-center px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-secondary/60 border border-slate-200 dark:border-border/40 font-mono text-sm sm:text-base md:text-lg text-indigo-700 dark:text-electric-cyan font-bold shadow-sm">
                <Code2 className="w-4 h-4 mr-2 text-indigo-600 dark:text-primary shrink-0" />
                <span>{'> '}{displayText}</span>
                <span className="animate-pulse text-indigo-500 dark:text-electric-violet ml-0.5">_</span>
              </div>
            </motion.div>

            <motion.p
              variants={staggerItem}
              className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Full Stack Software Developer with <strong className="text-slate-900 dark:text-foreground font-semibold">1.5+ year of production experience</strong> building
              responsive, high-performance web applications using{' '}
              <strong className="text-slate-900 dark:text-foreground font-semibold">React.js, Next.js 14, TypeScript, Node.js, and Strapi CMS</strong>.
              Specialized in scalable architecture, multi-channel AI platforms, Core Web Vitals optimization, and modern UI engineering.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-10"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto text-sm font-bold px-8 py-6 rounded-2xl btn-gradient cursor-pointer"
                onClick={handleDownloadResume}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-sm font-bold px-8 py-6 rounded-2xl border-slate-300 dark:border-border/60 hover:border-indigo-500 hover:text-indigo-600 dark:hover:border-primary/60 dark:hover:text-foreground bg-white/80 dark:bg-transparent shadow-sm cursor-pointer transition-all"
                onClick={() => scrollToSection('#projects')}
              >
                View Live Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="pt-6 border-t border-slate-200 dark:border-border/30 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono"
            >
              <span className="text-slate-800 dark:text-foreground/80 font-bold mr-1 text-[11px] uppercase tracking-wider">
                Tech Stack:
              </span>
              {[
                'React.js',
                'Next.js 14',
                'TypeScript',
                'Node.js',
                'Strapi CMS',
                'Tailwind CSS',
                'AWS S3',
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-secondary/50 text-slate-700 dark:text-muted-foreground border border-slate-200 dark:border-border/30 hover:text-indigo-600 dark:hover:text-foreground hover:border-indigo-400 dark:hover:border-primary/40 transition-colors cursor-default shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <div className="lg:col-span-5 flex justify-center items-center relative select-none">
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-indigo-500/30 via-purple-500/25 to-cyan-500/20 dark:from-electric-indigo/40 dark:via-electric-violet/30 dark:to-electric-cyan/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
            <div className="absolute w-48 h-48 bg-cyan-400/20 dark:bg-electric-cyan/20 rounded-full blur-2xl -top-4 -right-4 pointer-events-none" />

            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] flex justify-center items-center"
            >
              <img
                src="/Bhushan_mahajan.png"
                alt="Bhushan Mahajan"
                className="w-full h-auto object-contain drop-shadow-[0_20px_35px_rgba(79,70,229,0.3)] dark:drop-shadow-[0_25px_50px_rgba(145,94,255,0.45)] hover:scale-105 transition-transform duration-500"
                loading="eager"
              />

              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                className="absolute -top-2 -right-2 sm:-right-4 glass-panel px-3.5 py-2 rounded-2xl border border-indigo-200 dark:border-primary/40 shadow-lg shadow-indigo-500/10 dark:shadow-primary/15 flex items-center space-x-2.5 backdrop-blur-xl"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[11px] font-bold block text-slate-900 dark:text-foreground leading-tight">Next.js 14 & React</span>
                  <span className="text-[10px] font-mono font-semibold text-indigo-600 dark:text-electric-cyan">Specialist</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute bottom-6 -left-2 sm:-left-6 glass-panel px-3.5 py-2 rounded-2xl border border-slate-200 dark:border-border/50 shadow-lg shadow-black/10 dark:shadow-black/20 flex items-center space-x-2.5 backdrop-blur-xl"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Rocket className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[11px] font-bold block text-slate-900 dark:text-foreground leading-tight">5+ Live Apps</span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-muted-foreground font-semibold">Production</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-2 right-4 glass-panel px-3.5 py-1.5 rounded-full border border-emerald-300 dark:border-emerald-500/30 shadow-md flex items-center space-x-2 backdrop-blur-xl"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-mono font-bold text-slate-800 dark:text-foreground">Available for Opportunities</span>
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 ml-0.5" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8 }}
      >
        <button
          onClick={() => scrollToSection('#about')}
          className="flex flex-col items-center text-slate-500 hover:text-indigo-600 dark:text-muted-foreground dark:hover:text-foreground transition-colors group cursor-pointer"
          aria-label="Scroll to about section"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase mb-1.5 opacity-70 group-hover:opacity-100 transition-opacity font-semibold">
            Explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-5 w-5 text-indigo-600 dark:text-primary" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
