import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Sparkles, Code2, Layers, Database, Server, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';

const titles = [
  'Software Developer – SDE I',
  'Full Stack Developer',
  'React.js & Next.js Specialist',
  'MERN Stack Engineer',
];

export function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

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
      className="min-h-screen pt-24 pb-16 flex items-center justify-center relative overflow-hidden bg-background"
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/20 rounded-full filter blur-3xl animate-blob pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full filter blur-3xl animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-500/15 rounded-full filter blur-3xl animate-blob animation-delay-4000 pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Details */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-accent/80 border border-primary/20 text-primary text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span>SDE I @ Pixel Technologies Pvt Ltd</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4">
                Hi, I'm{' '}
                <span className="gradient-text">
                  BHUSHAN MAHAJAN
                </span>
              </h1>

              {/* Animated Rotating Role Title */}
              <div className="h-12 sm:h-14 overflow-hidden mb-6 flex items-center justify-center lg:justify-start">
                <motion.p
                  key={titleIndex}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground/90 flex items-center gap-2"
                >
                  <Code2 className="w-6 h-6 text-primary shrink-0" />
                  <span>{titles[titleIndex]}</span>
                </motion.p>
              </div>

              <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Full Stack Developer with <strong>1+ year of experience</strong> in developing responsive, scalable web applications using <strong>React.js, Next.js, TypeScript, Node.js</strong>, and <strong>Strapi CMS</strong>. Focused on scalable architecture, API integration, and Core Web Vitals optimization.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/20 text-sm font-bold px-6 py-6 rounded-xl" onClick={handleDownloadResume}>
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-sm font-bold px-6 py-6 rounded-xl border-border/80" onClick={() => scrollToSection('#projects')}>
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              {/* Quick Tech Pill Tags */}
              <div className="mt-10 pt-6 border-t border-border/40 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold text-muted-foreground">
                <span className="text-foreground/80 font-bold mr-1">Primary Tech Stack:</span>
                <span className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/40">React.js</span>
                <span className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/40">Next.js</span>
                <span className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/40">TypeScript</span>
                <span className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/40">Node.js</span>
                <span className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/40">Strapi</span>
                <span className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/40">AWS S3</span>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Floating Interactive Card */}
          <div className="lg:col-span-5 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="glass-panel p-8 rounded-3xl border border-primary/20 shadow-2xl relative overflow-hidden">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/40">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">developer_profile.ts</span>
                </div>

                <div className="space-y-4 font-mono text-xs sm:text-sm">
                  <div className="text-purple-400">
                    <span className="text-pink-400">const</span> engineer = {'{'}
                  </div>
                  <div className="pl-4 text-foreground/90">
                    <span className="text-blue-400">name</span>: <span className="text-green-400">'Bhushan Mahajan'</span>,
                  </div>
                  <div className="pl-4 text-foreground/90">
                    <span className="text-blue-400">title</span>: <span className="text-green-400">'Software Developer (SDE I)'</span>,
                  </div>
                  <div className="pl-4 text-foreground/90">
                    <span className="text-blue-400">company</span>: <span className="text-green-400">'Pixel Technologies'</span>,
                  </div>
                  <div className="pl-4 text-foreground/90">
                    <span className="text-blue-400">experience</span>: <span className="text-orange-400">'1+ Year'</span>,
                  </div>
                  <div className="pl-4 text-foreground/90">
                    <span className="text-blue-400">skills</span>: [
                    <span className="text-green-400">'React'</span>, <span className="text-green-400">'Next.js'</span>, <span className="text-green-400">'TypeScript'</span>, <span className="text-green-400">'Node'</span>, <span className="text-green-400">'Strapi'</span>
                    ],
                  </div>
                  <div className="pl-4 text-foreground/90">
                    <span className="text-blue-400">status</span>: <span className="text-green-400">'Building scalable web apps 🚀'</span>
                  </div>
                  <div className="text-purple-400">{'}'};</div>
                </div>

                {/* Floating Tech Badges */}
                <div className="mt-8 pt-6 border-t border-border/40 grid grid-cols-3 gap-3">
                  <div className="p-2.5 rounded-xl bg-background/60 backdrop-blur-md border border-border/50 text-center">
                    <Layers className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
                    <span className="text-[11px] font-bold block">Frontend</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-background/60 backdrop-blur-md border border-border/50 text-center">
                    <Server className="w-5 h-5 text-purple-500 mx-auto mb-1" />
                    <span className="text-[11px] font-bold block">Backend</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-background/60 backdrop-blur-md border border-border/50 text-center">
                    <Database className="w-5 h-5 text-pink-500 mx-auto mb-1" />
                    <span className="text-[11px] font-bold block">CMS & Cloud</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <button
          onClick={() => scrollToSection('#about')}
          className="flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors group"
          aria-label="Scroll to about"
        >
          <span className="text-xs font-semibold mb-1 group-hover:translate-y-0.5 transition-transform">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="h-5 w-5 text-primary" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
