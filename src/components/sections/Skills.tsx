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
import type { IconType } from 'react-icons';
import { Wrench } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { fadeUpVariants } from '../../lib/animations';

interface SkillItem {
  name: string;
  icon: IconType;
  color: string;
}

interface MarqueeRowProps {
  skills: SkillItem[];
  reverse?: boolean;
  speed?: number;
}

interface SkillCategory {
  label: string;
  count: string;
  description: string;
  icon: string;
}

const skillRows: SkillItem[][] = [
  [
    { name: 'React.js', icon: SiReact, color: '#61DAFB' },
    { name: 'Next.js 14', icon: SiNextdotjs, color: '#ffffff' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: SiCss, color: '#1572B6' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'Framer Motion', icon: SiFramer, color: '#ea4c89' },
    { name: 'GSAP', icon: SiGsap, color: '#88CE02' },
    { name: 'Vite', icon: SiVite, color: '#646CFF' },
  ],
  [
    { name: 'Material UI', icon: SiMui, color: '#007FFF' },
    { name: 'Chakra UI', icon: SiChakraui, color: '#319795' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'Express.js', icon: SiExpress, color: '#ffffff' },
    { name: 'REST APIs', icon: SiGraphql, color: '#E10098' },
    { name: 'Socket.IO', icon: SiSocketdotio, color: '#010101' },
    { name: 'Strapi CMS', icon: SiStrapi, color: '#4945FF' },
    { name: 'Three.js', icon: TbBrandThreejs, color: '#ffffff' },
    { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  ],
  [
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    { name: 'AWS S3', icon: FaAws, color: '#FF9900' },
    { name: 'CloudFront CDN', icon: FaAws, color: '#FF9900' },
    { name: 'Vercel', icon: SiVercel, color: '#ffffff' },
    { name: 'Git', icon: SiGit, color: '#F05032' },
    { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
    { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
  ],
];

const skillCategories: SkillCategory[] = [
  { label: 'Frontend', count: '10+', description: 'React, Next.js, TypeScript, Tailwind, Framer Motion, GSAP', icon: '⚡' },
  { label: 'Backend & APIs', count: '6+', description: 'Node.js, Express, REST APIs, Socket.IO, Auth / JWT, SSR', icon: '🔧' },
  { label: 'Cloud & DB', count: '6+', description: 'MongoDB, Firebase, AWS S3, CloudFront, Vercel, Git', icon: '☁️' },
];

function SkillPill({ skill }: { skill: SkillItem }) {
  const Icon = skill.icon;
  return (
    <div
      className="inline-flex items-center gap-2.5 select-none group cursor-default whitespace-nowrap flex-nowrap shrink-0"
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
        e.currentTarget.style.borderColor = `${skill.color}55`;
        e.currentTarget.style.background = `${skill.color}12`;
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(190,202,255,0.16)';
        e.currentTarget.style.background = 'rgba(122,135,255,0.05)';
        e.currentTarget.style.transform = 'translateY(0)';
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
        {skill.name}
      </span>
    </div>
  );
}

function MarqueeRow({ skills, reverse = false, speed = 28 }: MarqueeRowProps) {
  const loopedSkills = [...skills, ...skills];
  return (
    <div
      style={{
        overflow: 'hidden',
        width: '100%',
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <div
        className={reverse ? 'marquee-track marquee-track--reverse' : 'marquee-track'}
        style={{ animationDuration: `${speed}s` }}
      >
        {loopedSkills.map((skill, index) => (
          <SkillPill key={`${skill.name}-${index}`} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Core Competencies"
          title="Technical"
          highlight="Skills"
          description="Technologies, frameworks, and methodologies I leverage daily to build high-performance web applications."
        />

        <motion.div
          custom={0.15}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4 mb-14"
        >
          <MarqueeRow skills={skillRows[0]} reverse={false} speed={30} />
          <MarqueeRow skills={skillRows[1]} reverse={true} speed={36} />
          <MarqueeRow skills={skillRows[2]} reverse={false} speed={26} />
        </motion.div>

        <motion.div
          custom={0.3}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              custom={index * 0.06}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="glass-panel rounded-2xl p-5 glow-card flex items-start gap-4">
                <span className="text-2xl">{category.icon}</span>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <strong
                      style={{
                        fontFamily: 'Manrope, system-ui, sans-serif',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        color: '#eef0f8',
                        letterSpacing: '-0.04em',
                      }}
                    >
                      {category.count}
                    </strong>
                    <span
                      style={{
                        fontFamily: 'DM Mono, monospace',
                        fontSize: '9px',
                        fontWeight: 500,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: '#8db6ff',
                      }}
                    >
                      {category.label}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: 'Manrope, system-ui, sans-serif',
                      fontSize: '0.8rem',
                      color: '#8f96b1',
                      lineHeight: 1.55,
                    }}
                  >
                    {category.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          custom={0.4}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 max-w-5xl mx-auto"
        >
          <div className="glass-panel rounded-2xl p-6 sm:p-8 glow-card">
            <div className="flex items-start gap-4">
              <div
                className="p-3 rounded-xl shrink-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(79,95,255,0.2), rgba(122,135,255,0.12))',
                  border: '1px solid rgba(190,202,255,0.18)',
                }}
              >
                <Wrench className="w-5 h-5" style={{ color: '#9faeff' }} />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: 'Manrope, system-ui, sans-serif',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: '#eef0f8',
                    marginBottom: '0.5rem',
                  }}
                >
                  Always learning, always building
                </h3>
                <p
                  style={{
                    fontFamily: 'Manrope, system-ui, sans-serif',
                    fontSize: '0.9rem',
                    color: '#8f96b1',
                    lineHeight: 1.7,
                  }}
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
