import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Trophy, Zap, ShieldCheck, Rocket, CheckCircle, Code } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { SPRING_EASING, fadeUpVariants } from '../../lib/animations';

interface MetricItem {
  number: string;
  label: string;
  description: string;
  icon: typeof Trophy;
}

interface MilestoneHighlight {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  index: string;
}

const keyMetrics: MetricItem[] = [
  {
    number: '1.5+',
    label: 'Years Experience',
    description: 'Delivering scalable production web apps & enterprise CMS solutions at Pixel Technologies',
    icon: Zap,
  },
  {
    number: '5+',
    label: 'Deployed Platforms',
    description: 'High-performance applications including live commercial client systems and AI platforms with SSR/ISR',
    icon: Rocket,
  },
  {
    number: '100%',
    label: 'Clean Code & CWV',
    description: 'Optimized Core Web Vitals, modular TypeScript architecture, and AWS S3/CloudFront CDN caching',
    icon: ShieldCheck,
  },
  {
    number: '15+',
    label: 'Tech Stacks & Tools',
    description: 'React.js, Next.js 14, TypeScript, Node.js, Strapi, MongoDB, Firebase, AWS S3, Socket.IO, Git',
    icon: Code,
  },
];

const milestoneHighlights: MilestoneHighlight[] = [
  {
    title: 'Multi-Channel AI Automation Architecture',
    subtitle: 'Next.js 14, React Query',
    description: 'Engineered high-performance multilingual web infrastructure and programmatic SEO pipelines with MDX and Contentlayer2 for DuoChat AI.',
    badge: 'AI & Full Stack',
    index: '01',
  },
  {
    title: 'Enterprise Headless CMS Architecture',
    subtitle: 'Strapi CMS + Next.js (SSR / ISR)',
    description: 'Engineered dynamic healthcare marketing pages with TypeScript data modeling, custom REST API integration, and automated static generation for Gynoveda.',
    badge: 'Production Impact',
    index: '02',
  },
  {
    title: 'Real-Time Concurrency & Transactions',
    subtitle: 'Firebase Firestore & Socket.IO',
    description: 'Implemented robust seat reservation algorithms with automatic hold expiration and zero double-booking concurrency guarantees.',
    badge: 'Architecture',
    index: '03',
  },
];

const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: SPRING_EASING } },
};

export function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="achievements" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={containerRef}>
        <SectionHeader
          eyebrow="Key Accomplishments"
          title="Highlights &"
          highlight="Milestones"
          description="Quantifiable engineering outcomes, core technical milestones, and continuous professional excellence."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16"
        >
          {keyMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div key={index} variants={staggerItemVariants}>
                <div className="glass-panel rounded-2xl p-6 h-full glow-card text-center relative overflow-hidden group">
                  <div
                    className="h-1 absolute top-0 left-0 right-0"
                    style={{ background: 'linear-gradient(90deg, #4f5fff, #7a87ff, #8db6ff)' }}
                  />

                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                    style={{
                      background: 'linear-gradient(135deg, rgba(79,95,255,0.25), rgba(122,135,255,0.15))',
                      border: '1px solid rgba(190,202,255,0.2)',
                      boxShadow: '0 0 20px rgba(122,135,255,0.12)',
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: '#9faeff' }} />
                  </div>

                  <div
                    style={{
                      fontFamily: 'Manrope, system-ui, sans-serif',
                      fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                      fontWeight: 600,
                      color: '#eef0f8',
                      letterSpacing: '-0.05em',
                      lineHeight: 1,
                      marginBottom: '0.4rem',
                    }}
                  >
                    {metric.number}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '10px',
                      fontWeight: 500,
                      color: '#8db6ff',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {metric.label}
                  </h3>

                  <p
                    style={{
                      fontFamily: 'Manrope, system-ui, sans-serif',
                      fontSize: '0.8rem',
                      color: '#8f96b1',
                      lineHeight: 1.6,
                    }}
                  >
                    {metric.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          custom={0.2}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div style={{ borderTop: '1px solid rgba(190,202,255,0.2)' }}>
            {milestoneHighlights.map((item, index) => (
              <motion.div
                key={index}
                custom={index * 0.08}
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="py-6 grid gap-5 items-baseline"
                style={{
                  borderBottom: '1px solid rgba(190,202,255,0.1)',
                  gridTemplateColumns: '70px 1fr 1.1fr',
                }}
              >
                <span
                  style={{
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '11px',
                    fontWeight: 500,
                    color: '#737da9',
                    letterSpacing: '0.12em',
                  }}
                >
                  {item.index}
                </span>

                <div>
                  <span
                    className="inline-block mb-2 px-2.5 py-1 rounded-full"
                    style={{
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '9px',
                      fontWeight: 500,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: '#8db6ff',
                      background: 'rgba(122,135,255,0.08)',
                      border: '1px solid rgba(190,202,255,0.18)',
                    }}
                  >
                    {item.badge}
                  </span>
                  <h4
                    style={{
                      fontFamily: 'Manrope, system-ui, sans-serif',
                      fontSize: 'clamp(1.1rem, 2vw, 1.6rem)',
                      fontWeight: 500,
                      color: '#eef0f8',
                      letterSpacing: '-0.03em',
                      margin: 0,
                    }}
                  >
                    {item.title}
                  </h4>
                  <div
                    style={{
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '10px',
                      fontWeight: 500,
                      color: '#7a87ff',
                      marginTop: '0.35rem',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {item.subtitle}
                  </div>
                </div>

                <div>
                  <p
                    style={{
                      fontFamily: 'Manrope, system-ui, sans-serif',
                      fontSize: '0.88rem',
                      color: '#858da9',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {item.description}
                  </p>
                  <div
                    className="mt-3 flex items-center gap-2"
                    style={{
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '9px',
                      fontWeight: 500,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#52d699',
                    }}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    Verified Production Competency
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
