import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Trophy, Zap, ShieldCheck, Rocket, Star, CheckCircle, Code } from 'lucide-react';

interface MetricItem {
  number: string;
  label: string;
  description: string;
  icon: typeof Trophy;
  gradient: string;
}

const keyMetrics: MetricItem[] = [
  {
    number: '1+',
    label: 'Years Experience',
    description: 'Delivering scalable production web apps & enterprise CMS solutions at Pixel Technologies',
    icon: Zap,
    gradient: 'from-indigo-600 to-violet-600',
  },
  {
    number: '5+',
    label: 'Deployed Platforms',
    description: 'High-performance applications including live commercial client systems and AI platforms with SSR/ISR',
    icon: Rocket,
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    number: '100%',
    label: 'Clean Code & CWV',
    description: 'Optimized Core Web Vitals, modular TypeScript architecture, and AWS S3/CloudFront CDN caching',
    icon: ShieldCheck,
    gradient: 'from-emerald-600 to-teal-600',
  },
  {
    number: '15+',
    label: 'Tech Stacks & Tools',
    description: 'React.js, Next.js 14, TypeScript, Node.js, Strapi, MongoDB, Firebase, AWS S3, Socket.IO, Git',
    icon: Code,
    gradient: 'from-blue-600 to-cyan-600',
  },
];

const highlights = [
  {
    title: 'Multi-Channel AI Automation Architecture',
    subtitle: 'Next.js 14, React Query, i18n (15 Languages) & RTL',
    description:
      'Engineered high-performance multilingual web infrastructure and programmatic SEO pipelines with MDX and Contentlayer2 for DuoChat AI.',
    badge: 'AI & Full Stack',
  },
  {
    title: 'Enterprise Headless CMS Architecture',
    subtitle: 'Strapi CMS + Next.js (SSR / ISR)',
    description:
      'Engineered dynamic healthcare marketing pages with TypeScript data modeling, custom REST API integration, and automated static generation for Gynoveda.',
    badge: 'Production Impact',
  },
  {
    title: 'Real-Time Concurrency & Transactions',
    subtitle: 'Firebase Firestore & Socket.IO',
    description:
      'Implemented robust seat reservation algorithms with automatic hold expiration and zero double-booking concurrency guarantees.',
    badge: 'Architecture',
  },
];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.2, 1] } },
};

export function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="achievements" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={containerRef}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-badge mx-auto mb-4">
            <Trophy className="w-3.5 h-3.5 text-indigo-600 dark:text-primary" />
            <span>Key Accomplishments</span>
          </div>
          <h2 className="section-title mb-4 text-slate-900 dark:text-foreground">
            Highlights & <span className="gradient-text">Milestones</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-4" />
          <p className="section-description">
            Quantifiable engineering outcomes, core technical milestones, and continuous professional excellence.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16"
        >
          {keyMetrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div key={idx} variants={fadeUp}>
                <div className="glass-panel rounded-2xl p-6 h-full glow-card text-center relative overflow-hidden group border-slate-200 dark:border-border/40">
                  {/* Top indicator */}
                  <div className={`h-1.5 bg-gradient-to-r ${metric.gradient} absolute top-0 left-0 right-0`} />

                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${metric.gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-md shadow-indigo-500/20 text-white`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-foreground mb-1 tracking-tight">
                    {metric.number}
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-foreground mb-2">{metric.label}</h3>

                  <p className="text-xs text-slate-600 dark:text-muted-foreground leading-relaxed font-normal">
                    {metric.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Featured Technical Highlights */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="glass-panel rounded-2xl p-6 sm:p-7 glow-card h-full flex flex-col justify-between border-slate-200 dark:border-border/40 hover:border-indigo-400 dark:hover:border-primary/40 transition-all group">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-indigo-50 dark:bg-primary/10 text-indigo-700 dark:text-primary border border-indigo-200 dark:border-primary/20">
                        {item.badge}
                      </span>
                      <Star className="w-4 h-4 text-amber-500 opacity-80 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 dark:text-foreground mb-1 group-hover:text-indigo-600 dark:group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>

                    <div className="text-xs font-mono text-indigo-600 dark:text-electric-violet mb-3 font-bold">
                      {item.subtitle}
                    </div>

                    <p className="text-sm text-slate-600 dark:text-muted-foreground leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-border/20 flex items-center text-xs text-slate-600 dark:text-muted-foreground font-semibold">
                    <CheckCircle className="w-4 h-4 mr-2 text-emerald-600 dark:text-emerald-400" />
                    <span>Verified Production Competency</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
