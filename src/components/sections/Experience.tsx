import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Building2, CheckCircle2 } from 'lucide-react';
import { TechBadge } from '../ui/TechBadge';

const SPRING = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: SPRING, delay },
  }),
};

const experiences = [
  {
    role: 'Software Developer – SDE I',
    company: 'Pixel Technologies Pvt Ltd',
    location: 'Indore, MP',
    period: 'Sep 2025 – Present',
    type: 'Full-time',
    description: [
      'Develop and maintain production-grade web applications and AI platforms using React.js, Next.js 14, TypeScript, JavaScript (ES6+), and Tailwind CSS with reusable component design.',
      'Architected marketing website for DuoChat (multi-channel AI automation platform) supporting 15 languages (i18n & RTL) and MDX content pipelines.',
      'Integrating Strapi CMS for enterprise client applications (Gynoveda) handling dynamic content, API data fetching, and content modeling.',
      'Contribute to both frontend and backend development including REST API integration, authentication workflows, and server endpoints.',
      'Optimize application performance through code splitting, lazy loading, image optimization, caching strategies, and Core Web Vitals improvements.',
      'Manage static assets and CDN deployments using AWS services such as S3 and CloudFront.',
      'Collaborate using Git/GitHub in an Agile environment with continuous code reviews, feature development, and bug fixes.',
    ],
    tech: ['Next.js 14', 'React.js', 'TypeScript', 'Strapi CMS', 'Tailwind CSS', 'AWS S3', 'CloudFront', 'React Query', 'HeroUI', 'i18n', 'Node.js', 'REST APIs', 'Git'],
  },
  {
    role: 'React JS Developer Intern',
    company: 'Futurism Technologies',
    location: 'Pune, MH',
    period: 'Jan 2025 – Jul 2025',
    type: 'Internship',
    description: [
      'Developed scalable single-page applications using React.js, JavaScript (ES6+), and React Hooks with component-based architecture.',
      'Built dynamic forms using Formik validation, integrated Firebase Authentication, Cloud Firestore, and real-time Socket.IO/WebSockets.',
      'Implemented Role-Based Access Control (RBAC), protected routing, and secure authentication flows.',
      'Crafted responsive and accessible interfaces with Material UI and Tailwind CSS.',
      'Collaborated in Agile/Scrum sprints participating in sprint planning, code reviews, and UI/UX improvements.',
    ],
    tech: ['React.js', 'JavaScript', 'Firebase', 'Formik', 'Socket.IO', 'Material UI', 'RBAC', 'REST APIs', 'Agile'],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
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
          <p className="eyebrow-label mb-6">Career Path</p>
          <h2 className="section-title text-foreground dark:text-[#eef0f8]">
            Work <em>Experience</em>
          </h2>
          <div className="w-16 h-px mt-6 mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #7a87ff, transparent)' }} />
          <p className="section-description mt-6">
            Hands-on professional engineering experience delivering production web applications and CMS-backed scalable platforms.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline bar */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px">
            <div className="w-full h-full" style={{ background: 'linear-gradient(to bottom, #7a87ff, rgba(122,135,255,0.1))' }} />
          </div>

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                custom={index * 0.12}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="relative pl-0 md:pl-16"
              >
                {/* Timeline node */}
                <div
                  className="hidden md:flex absolute left-8 top-6 -translate-x-1/2 w-8 h-8 rounded-full items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #4f5fff, #7a87ff)',
                    boxShadow: '0 0 16px rgba(122,135,255,0.4)',
                    border: '3px solid #03040a',
                  }}
                >
                  <Briefcase className="w-3.5 h-3.5 text-white" />
                </div>

                {/* Card */}
                <div className="glass-panel rounded-2xl overflow-hidden glow-card group">
                  {/* Gradient accent bar */}
                  <div className="h-1" style={{ background: 'linear-gradient(90deg, #4f5fff, #7a87ff, #8db6ff)' }} />

                  <div className="p-6 sm:p-8">
                    {/* Card header */}
                    <div
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4"
                      style={{ borderBottom: '1px solid rgba(190,202,255,0.1)' }}
                    >
                      <div>
                        <span
                          className="inline-block mb-2 px-3 py-1 rounded-full"
                          style={{
                            fontFamily: 'DM Mono, monospace',
                            fontSize: '9px',
                            fontWeight: 500,
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                            color: '#8db6ff',
                            background: 'rgba(122,135,255,0.1)',
                            border: '1px solid rgba(190,202,255,0.18)',
                          }}
                        >
                          {exp.type}
                        </span>
                        <h3
                          className="group-hover:text-[#8db6ff] transition-colors"
                          style={{
                            fontFamily: 'Manrope, system-ui, sans-serif',
                            fontSize: 'clamp(1.2rem, 2.2vw, 1.8rem)',
                            fontWeight: 600,
                            color: '#eef0f8',
                            letterSpacing: '-0.04em',
                            margin: 0,
                          }}
                        >
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5">
                          <span
                            className="flex items-center"
                            style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', fontWeight: 500, color: '#8790b4', letterSpacing: '0.08em' }}
                          >
                            <Building2 className="w-3.5 h-3.5 mr-1.5" style={{ color: '#9faeff' }} />
                            {exp.company}
                          </span>
                          <span
                            className="flex items-center"
                            style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', fontWeight: 500, color: '#737da9', letterSpacing: '0.06em' }}
                          >
                            <MapPin className="w-3 h-3 mr-1" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div
                        className="flex items-center self-start sm:self-auto shrink-0 px-4 py-2 rounded-xl"
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '11px',
                          fontWeight: 500,
                          letterSpacing: '0.08em',
                          color: '#9faeff',
                          background: 'rgba(122,135,255,0.08)',
                          border: '1px solid rgba(190,202,255,0.16)',
                        }}
                      >
                        <Calendar className="w-3.5 h-3.5 mr-1.5" />
                        {exp.period}
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-2.5 mb-6">
                      {exp.description.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mr-2.5 mt-0.5"
                            style={{ color: '#7a87ff' }}
                          />
                          <span
                            style={{ fontFamily: 'Manrope, system-ui, sans-serif', fontSize: '0.88rem', color: '#b4b9cf', lineHeight: 1.6 }}
                          >
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech pills */}
                    <div className="flex flex-wrap gap-2 pt-3" style={{ borderTop: '1px solid rgba(190,202,255,0.08)' }}>
                      {exp.tech.map((t, tIdx) => (
                        <TechBadge key={tIdx} name={t} />
                      ))}
                    </div>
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
