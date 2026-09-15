import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Wrench, Layout, Server, Database, Terminal, Lightbulb } from 'lucide-react';

const SPRING = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: SPRING, delay },
  }),
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: SPRING } },
};

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    skills: ['React.js', 'Next.js 14', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HeroUI', 'Material UI', 'Framer Motion', 'GSAP', 'HTML5 / CSS3'],
  },
  {
    title: 'Backend & Data Pipelines',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'React Query', 'SSR / SSG / ISR', 'i18n & RTL', 'MDX & Contentlayer2', 'Socket.IO', 'Auth / JWT'],
  },
  {
    title: 'Database & Cloud',
    icon: Database,
    skills: ['MongoDB', 'Firebase (Auth & Firestore)', 'AWS S3', 'AWS CloudFront CDN', 'Vercel'],
  },
  {
    title: 'Tools & CMS Platforms',
    icon: Terminal,
    skills: ['Strapi CMS', 'Git & GitHub', 'Postman', 'Core Web Vitals', 'Programmatic SEO'],
  },
  {
    title: 'Professional & Soft Skills',
    icon: Lightbulb,
    skills: ['Quick Learner', 'Analytical Thinking', 'Agile / Scrum Sprints', 'Continuous Learning', 'Team Collaboration'],
  },
];

// Skill group index number formatting like reference
const groupNumbers = ['01', '02', '03', '04', '05'];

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

        {/* Two-column layout like reference — heading left, groups right */}
        <div className="max-w-5xl mx-auto">

          {/* Skill groups — reference editorial table style */}
          <motion.div
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div style={{ borderTop: '1px solid rgba(190,202,255,0.16)' }}>
              {skillCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <motion.div
                    key={index}
                    custom={index * 0.06}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="py-5 grid"
                    style={{
                      borderBottom: '1px solid rgba(190,202,255,0.1)',
                      gridTemplateColumns: '180px 1fr',
                      gap: '1.5rem',
                      alignItems: 'start',
                    }}
                  >
                    {/* Label column */}
                    <div className="flex items-start gap-3" style={{ paddingTop: '0.1rem' }}>
                      <span
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '11px',
                          fontWeight: 500,
                          color: '#737da9',
                          letterSpacing: '0.12em',
                          minWidth: '1.8rem',
                        }}
                      >
                        {groupNumbers[index]}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <Icon className="w-3.5 h-3.5" style={{ color: '#9faeff' }} />
                          <strong
                            style={{
                              fontFamily: 'DM Mono, monospace',
                              fontSize: '11px',
                              fontWeight: 500,
                              color: '#e7e9f7',
                              letterSpacing: '0.06em',
                            }}
                          >
                            {category.title}
                          </strong>
                        </div>
                      </div>
                    </div>

                    {/* Skills tokens column */}
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      className="flex flex-wrap gap-2"
                    >
                      {category.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skillIndex}
                          variants={staggerItem}
                          className="skill-token cursor-default"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Bottom card — intro text */}
          <motion.div
            custom={0.35}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-12"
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
                    I continuously invest in expanding my skill set with modern tools, frameworks, and best practices. Currently exploring advanced patterns in server components, edge computing, and AI-integrated interfaces.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
