import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript,
  SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb,
  SiFirebase, SiVercel, SiGit, SiGithub,
  SiPostman, SiGraphql, SiSocketdotio, SiStrapi,
  SiFigma, SiMui, SiChakraui, SiVite, SiGsap,
  SiFramer, SiHtml5, SiCss,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { TbBrandThreejs } from 'react-icons/tb';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { IconType } from 'react-icons';
import { Wrench } from 'lucide-react';

const SPRING = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (delay: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.9, ease: SPRING, delay },
  }),
};

// ── Tech icon + color mapping ──────────────────────────────
interface Tech {
  name: string;
  icon: IconType;
  color: string; // icon colour on hover
}

const rows: Tech[][] = [
  // Row 1 — Core Frontend
  [
    { name: 'React.js',        icon: SiReact,        color: '#61DAFB' },
    { name: 'Next.js 14',      icon: SiNextdotjs,    color: '#ffffff' },
    { name: 'TypeScript',      icon: SiTypescript,   color: '#3178C6' },
    { name: 'JavaScript',      icon: SiJavascript,   color: '#F7DF1E' },
    { name: 'HTML5',           icon: SiHtml5,        color: '#E34F26' },
    { name: 'CSS3',            icon: SiCss,          color: '#1572B6' },
    { name: 'Tailwind CSS',    icon: SiTailwindcss,  color: '#06B6D4' },
    { name: 'Framer Motion',   icon: SiFramer,       color: '#ea4c89' },
    { name: 'GSAP',            icon: SiGsap,         color: '#88CE02' },
    { name: 'Vite',            icon: SiVite,         color: '#646CFF' },
  ],
  // Row 2 — UI Libraries & Backend
  [
    { name: 'Material UI',     icon: SiMui,          color: '#007FFF' },
    { name: 'Chakra UI',       icon: SiChakraui,     color: '#319795' },
    { name: 'Node.js',         icon: SiNodedotjs,    color: '#339933' },
    { name: 'Express.js',      icon: SiExpress,      color: '#ffffff' },
    { name: 'REST APIs',       icon: SiGraphql,      color: '#E10098' },
    { name: 'Socket.IO',       icon: SiSocketdotio,  color: '#010101' },
    { name: 'Strapi CMS',      icon: SiStrapi,       color: '#4945FF' },
    { name: 'Three.js',        icon: TbBrandThreejs, color: '#ffffff' },
    { name: 'Figma',           icon: SiFigma,        color: '#F24E1E' },
  ],
  // Row 3 — Cloud, DB & Tools
  [
    { name: 'MongoDB',         icon: SiMongodb,      color: '#47A248' },
    { name: 'Firebase',        icon: SiFirebase,     color: '#FFCA28' },
    { name: 'AWS S3',          icon: FaAws,          color: '#FF9900' },
    { name: 'CloudFront CDN',  icon: FaAws,          color: '#FF9900' },
    { name: 'Vercel',          icon: SiVercel,       color: '#ffffff' },
    { name: 'Git',             icon: SiGit,          color: '#F05032' },
    { name: 'GitHub',          icon: SiGithub,       color: '#ffffff' },
    { name: 'Postman',         icon: SiPostman,      color: '#FF6C37' },
  ],
];

// ── Pill component ──────────────────────────────────────────
function TechPill({ tech }: { tech: Tech }) {
  const Icon = tech.icon;
  return (
    <div
      className="flex items-center gap-2.5 select-none group cursor-default"
      style={{
        padding: '0.55rem 1.1rem',
        borderRadius: '999px',
        border: '1px solid rgba(190,202,255,0.16)',
        background: 'rgba(122,135,255,0.05)',
        flexShrink: 0,
        marginRight: '0.75rem',
        transition: 'border-color 0.25s, background 0.25s, transform 0.25s cubic-bezier(0.22,1,0.36,1)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = `${tech.color}55`;
        (e.currentTarget as HTMLElement).style.background = `${tech.color}12`;
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(190,202,255,0.16)';
        (e.currentTarget as HTMLElement).style.background = 'rgba(122,135,255,0.05)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
      }}
    >
      <Icon
        style={{
          width: '1rem',
          height: '1rem',
          color: '#737da9',
          flexShrink: 0,
          transition: 'color 0.25s',
        }}
        className="group-hover:!text-inherit"
        // @ts-ignore inline override via inline style on parent handled via JS
      />
      <span
        style={{
          fontFamily: 'DM Mono, monospace',
          fontSize: '0.78rem',
          fontWeight: 500,
          color: '#c8cde2',
          whiteSpace: 'nowrap',
          letterSpacing: '0.02em',
        }}
      >
        {tech.name}
      </span>
    </div>
  );
}

// ── Marquee row ─────────────────────────────────────────────
function MarqueeRow({ techs, reverse = false, speed = 28 }: { techs: Tech[]; reverse?: boolean; speed?: number }) {
  const doubled = [...techs, ...techs]; // duplicate for seamless loop
  return (
    <div style={{ overflow: 'hidden', width: '100%', maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' }}>
      <div
        className={reverse ? 'marquee-track marquee-track--reverse' : 'marquee-track'}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((tech, i) => (
          <TechPill key={`${tech.name}-${i}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="eyebrow-label mb-6">Core Competencies</p>
          <h2 className="section-title text-foreground dark:text-[#f1f2fa]">
            Technical <em>Skills</em>
          </h2>
          <div className="w-16 h-px mt-6 mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #7a87ff, transparent)' }} />
          <p className="section-description mt-6">
            Technologies, frameworks, and methodologies I leverage daily to build high-performance web applications.
          </p>
        </motion.div>

        {/* ── Carousel Rows ── */}
        <motion.div
          custom={0.15}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4 mb-14"
        >
          <MarqueeRow techs={rows[0]} reverse={false} speed={30} />
          <MarqueeRow techs={rows[1]} reverse={true}  speed={36} />
          <MarqueeRow techs={rows[2]} reverse={false} speed={26} />
        </motion.div>

        {/* ── Category summary cards ── */}
        <motion.div
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {[
            { label: 'Frontend', count: '10+', desc: 'React, Next.js, TypeScript, Tailwind, Framer Motion, GSAP', icon: '⚡' },
            { label: 'Backend & APIs', count: '6+', desc: 'Node.js, Express, REST APIs, Socket.IO, Auth / JWT, SSR', icon: '🔧' },
            { label: 'Cloud & DB', count: '6+', desc: 'MongoDB, Firebase, AWS S3, CloudFront, Vercel, Git', icon: '☁️' },
          ].map((cat, i) => (
            <motion.div
              key={i}
              custom={i * 0.06}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="glass-panel rounded-2xl p-5 glow-card flex items-start gap-4">
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <strong
                      style={{ fontFamily: 'Manrope, system-ui, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: '#eef0f8', letterSpacing: '-0.04em' }}
                    >
                      {cat.count}
                    </strong>
                    <span
                      style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8db6ff' }}
                    >
                      {cat.label}
                    </span>
                  </div>
                  <p
                    style={{ fontFamily: 'Manrope, system-ui, sans-serif', fontSize: '0.8rem', color: '#8f96b1', lineHeight: 1.55 }}
                  >
                    {cat.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom "always learning" note */}
        <motion.div
          custom={0.4}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 max-w-5xl mx-auto"
        >
          <div className="glass-panel rounded-2xl p-6 sm:p-8 glow-card">
            <div className="flex items-start gap-4">
              <div
                className="p-3 rounded-xl shrink-0"
                style={{ background: 'linear-gradient(135deg, rgba(79,95,255,0.2), rgba(122,135,255,0.12))', border: '1px solid rgba(190,202,255,0.18)' }}
              >
                <Wrench className="w-5 h-5" style={{ color: '#9faeff' }} />
              </div>
              <div>
                <h3
                  style={{ fontFamily: 'Manrope, system-ui, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: '#eef0f8', marginBottom: '0.5rem' }}
                >
                  Always learning, always building
                </h3>
                <p
                  style={{ fontFamily: 'Manrope, system-ui, sans-serif', fontSize: '0.9rem', color: '#8f96b1', lineHeight: 1.7 }}
                >
                  Continuously expanding my skill set with modern tools, frameworks, and best practices. Currently exploring advanced patterns in server components, edge computing, and AI-integrated interfaces.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
