import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript,
  SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb,
  SiFirebase, SiVercel, SiGit, SiGithub,
  SiPostman, SiGraphql, SiSocketdotio, SiStrapi,
  SiMui, SiChakraui, SiVite, SiGsap, SiFramer,
  SiHtml5, SiRedux, SiPrisma, SiDocker,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { TbBrandThreejs } from 'react-icons/tb';
import type { IconType } from 'react-icons';

// ── Centralized tech icon + colour registry ──────────────────
const TECH_MAP: Record<string, { icon: IconType; color: string }> = {
  // Frameworks
  'React.js':        { icon: SiReact,        color: '#61DAFB' },
  'react':           { icon: SiReact,        color: '#61DAFB' },
  'Next.js 14':      { icon: SiNextdotjs,    color: '#ffffff' },
  'Next.js':         { icon: SiNextdotjs,    color: '#ffffff' },
  'TypeScript':      { icon: SiTypescript,   color: '#3178C6' },
  'JavaScript':      { icon: SiJavascript,   color: '#F7DF1E' },
  'JavaScript (ES6+)': { icon: SiJavascript, color: '#F7DF1E' },
  'HTML5 / CSS3':    { icon: SiHtml5,        color: '#E34F26' },
  // Styling
  'Tailwind CSS':    { icon: SiTailwindcss,  color: '#06B6D4' },
  'HeroUI':          { icon: SiReact,        color: '#61DAFB' },
  'Material UI':     { icon: SiMui,          color: '#007FFF' },
  'Chakra UI':       { icon: SiChakraui,     color: '#319795' },
  // Animation
  'Framer Motion':   { icon: SiFramer,       color: '#ea4c89' },
  'GSAP':            { icon: SiGsap,         color: '#88CE02' },
  // Backend
  'Node.js':         { icon: SiNodedotjs,    color: '#339933' },
  'Express.js':      { icon: SiExpress,      color: '#aaaaaa' },
  'REST APIs':       { icon: SiGraphql,      color: '#E10098' },
  'GraphQL':         { icon: SiGraphql,      color: '#E10098' },
  'Socket.IO':       { icon: SiSocketdotio,  color: '#aaaaaa' },
  // CMS & Tools
  'Strapi CMS':      { icon: SiStrapi,       color: '#4945FF' },
  'Git & GitHub':    { icon: SiGit,          color: '#F05032' },
  'Git':             { icon: SiGit,          color: '#F05032' },
  'GitHub':          { icon: SiGithub,       color: '#aaaaaa' },
  'Postman':         { icon: SiPostman,      color: '#FF6C37' },
  // DB & Cloud
  'MongoDB':         { icon: SiMongodb,      color: '#47A248' },
  'Firebase':        { icon: SiFirebase,     color: '#FFCA28' },
  'Firebase Auth':   { icon: SiFirebase,     color: '#FFCA28' },
  'Firestore':       { icon: SiFirebase,     color: '#FFCA28' },
  'Firebase (Auth & Firestore)': { icon: SiFirebase, color: '#FFCA28' },
  'AWS S3':          { icon: FaAws,          color: '#FF9900' },
  'CloudFront':      { icon: FaAws,          color: '#FF9900' },
  'AWS CloudFront CDN': { icon: FaAws,       color: '#FF9900' },
  'Vercel':          { icon: SiVercel,       color: '#aaaaaa' },
  // State
  'Redux':           { icon: SiRedux,        color: '#764ABC' },
  'Context API':     { icon: SiReact,        color: '#61DAFB' },
  // 3D
  'Three.js':        { icon: TbBrandThreejs, color: '#aaaaaa' },
  // Misc
  'MDX':             { icon: SiNextdotjs,    color: '#ffffff' },
  'i18n':            { icon: SiReact,        color: '#61DAFB' },
  'React Query':     { icon: SiReact,        color: '#FF4154' },
  'SSR / SSG / ISR': { icon: SiNextdotjs,   color: '#ffffff' },
  'Docker':          { icon: SiDocker,       color: '#2496ED' },
  'Prisma':          { icon: SiPrisma,       color: '#aaaaaa' },
  'Vite':            { icon: SiVite,         color: '#646CFF' },
  // Agile
  'Agile':           { icon: SiReact,        color: '#61DAFB' },
};

// ── Exported TechBadge component ─────────────────────────────
export function TechBadge({ name }: { name: string }) {
  const entry = TECH_MAP[name];
  const Icon = entry?.icon;

  return (
    <span
      className="inline-flex items-center gap-1.5 skill-token group cursor-default select-none whitespace-nowrap flex-nowrap shrink-0"
      style={{
        borderRadius: '999px',
        whiteSpace: 'nowrap',
        display: 'inline-flex',
        alignItems: 'center',
        flexWrap: 'nowrap',
        flexShrink: 0,
      }}
    >
      {Icon && (
        <Icon
          style={{
            width: '0.85rem',
            height: '0.85rem',
            color: entry.color,
            flexShrink: 0,
            opacity: 0.9,
            transition: 'opacity 0.2s',
          }}
          className="group-hover:opacity-100 shrink-0"
        />
      )}
      <span className="whitespace-nowrap leading-none" style={{ whiteSpace: 'nowrap' }}>
        {name}
      </span>
    </span>
  );
}
