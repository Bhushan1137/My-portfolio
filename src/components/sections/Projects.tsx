import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, FolderGit2, Sparkles } from 'lucide-react';
import { TechBadge } from '../ui/TechBadge';
import { SectionHeader } from '../ui/SectionHeader';
import { SPRING_EASING, fadeUpVariants } from '../../lib/animations';

type ProjectCategory = 'All' | 'Live Project' | 'Full Stack' | 'Frontend';

interface ProjectItem {
  title: string;
  index: string;
  category: 'Live Project' | 'Full Stack' | 'Frontend';
  isLiveProject?: boolean;
  description: string;
  highlights: string[];
  technologies: string[];
  github?: string;
  demo?: string;
}

const portfolioProjects: ProjectItem[] = [
  {
    title: 'DuoChat – AI Automation Platform',
    index: '01',
    category: 'Live Project',
    isLiveProject: true,
    description: 'A multi-channel AI automation platform supporting WhatsApp, Instagram, AI Calling, Shopify, LinkedIn, and omni-channel messaging. High-performance marketing website with multilingual internationalization.',
    highlights: [
      'Developed and maintained high-performance marketing website using Next.js 14, TypeScript, React, and Tailwind CSS',
      'Implemented internationalization (i18n) for 15 languages, including full RTL language support',
      'Engineered scalable multilingual content pipelines with MDX and Contentlayer2',
      'Integrated modern UI libraries and fluid animations using HeroUI, Framer Motion, and GSAP',
      'Contributed to robust SEO: dynamic sitemaps, hreflang support, structured data (JSON-LD)',
    ],
    technologies: ['Next.js 14', 'TypeScript', 'React', 'Tailwind CSS', 'React Query', 'HeroUI', 'Framer Motion', 'GSAP', 'MDX', 'i18n'],
    github: 'https://github.com/Bhushan1137/',
    demo: 'https://duochat.ai/',
  },
  {
    title: 'Gynoveda Marketing Website',
    index: '02',
    category: 'Live Project',
    isLiveProject: true,
    description: 'A production-grade healthcare marketing platform built with Next.js, React.js, TypeScript, and Strapi CMS. Delivering high-performance, SEO-optimized dynamic pages with SSG, SSR, and ISR rendering.',
    highlights: [
      'Built dynamic pages integrating Strapi CMS with REST APIs and TypeScript modeling',
      'Server-Side Rendering (SSR) & Incremental Static Regeneration (ISR) for SEO & speed',
      'Optimized Core Web Vitals via AWS S3 & CloudFront CDN asset caching strategies',
      'Contributed to frontend and backend endpoints, Strapi content modeling, and data validation',
    ],
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Strapi CMS', 'Node.js', 'AWS S3', 'CloudFront', 'Tailwind CSS', 'REST APIs'],
    github: 'https://github.com/Bhushan1137/',
    demo: 'https://www.gynoveda.com/',
  },
  {
    title: 'Movie Ticket Booking App',
    index: '03',
    category: 'Full Stack',
    description: 'A BookMyShow-like platform built with React.js, Firebase (Auth & Firestore), and Material UI. Implemented Firestore transactions for seat reservation to prevent double booking.',
    highlights: [
      'Real-time Firestore seat reservations with double-booking prevention',
      'Automatic temporary seat-hold expiration mechanism',
      'Firebase Authentication & role-based protected routes',
      'Consumed third-party movie APIs for dynamic real-time movie listings',
    ],
    technologies: ['React.js', 'Firebase Auth', 'Firestore', 'Material UI', 'Context API', 'React Router'],
    github: 'https://github.com/Bhushan1137/Movie-Ticket-Booking',
    demo: 'https://movie-ticket-booking-bhushan.vercel.app/home',
  },
  {
    title: 'Rippletone – Musical Website',
    index: '04',
    category: 'Full Stack',
    description: 'A dynamic music streaming platform utilizing React.js for front-end and Node.js/Express.js for backend REST APIs. Full CRUD operations for playlists and playback state.',
    highlights: [
      'Full-stack architecture with custom Node.js/Express REST API endpoints',
      'Playlist management & music streaming state synchronization',
      'Responsive UI component library built with Chakra UI',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'Chakra UI', 'Context API'],
    github: 'https://github.com/Bhushan1137/RippleTone-musical-website',
    demo: 'https://ripple-tone-musical-website.vercel.app/login',
  },
  {
    title: 'Hotel Booking Website',
    index: '05',
    category: 'Frontend',
    description: 'Front-end hotel search and booking application built with ReactJS. Features interactive location filtering, star rating selection, and intuitive user interface.',
    highlights: [
      'Location and rating filter algorithms for fast search results',
      'Clean component architecture with responsive layout design',
    ],
    technologies: ['React.js', 'JavaScript', 'JSON Data', 'CSS3'],
    github: 'https://github.com/Bhushan1137/Hotel_Booking',
  },
];

const categoryFilters: ProjectCategory[] = ['All', 'Live Project', 'Full Stack', 'Frontend'];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');

  const filteredProjects = portfolioProjects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Live Project') return project.isLiveProject;
    return project.category === activeFilter;
  });

  return (
    <section id="projects" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Featured Portfolio"
          title="Projects &"
          highlight="Live Work"
          description="Showcase of enterprise client platforms, AI automation platforms, and full-stack personal applications."
        />

        <motion.div
          custom={0.1}
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-2 mb-14"
        >
          {categoryFilters.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className="cursor-pointer transition-all duration-300"
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '10px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                padding: '0.5rem 1.1rem',
                borderRadius: '999px',
                border: activeFilter === category
                  ? '1px solid rgba(141,182,255,0.7)'
                  : '1px solid rgba(190,202,255,0.2)',
                background: activeFilter === category
                  ? 'linear-gradient(135deg, rgba(79,95,255,0.3), rgba(122,135,255,0.2))'
                  : 'rgba(122,135,255,0.04)',
                color: activeFilter === category ? '#eef0f8' : '#8790b4',
                transform: activeFilter === category ? 'translateY(-1px)' : 'none',
                boxShadow: activeFilter === category ? '0 0 18px rgba(122,135,255,0.2)' : 'none',
              }}
            >
              {category === 'Live Project' && (
                <Sparkles className="w-3 h-3 inline mr-1.5" style={{ color: '#fbbf24' }} />
              )}
              {category}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: SPRING_EASING, delay: index * 0.06 }}
                className={project.isLiveProject ? 'md:col-span-2' : ''}
              >
                <div
                  className="glass-panel rounded-2xl h-full flex flex-col overflow-hidden tilt-card group relative"
                  style={{
                    border: project.isLiveProject
                      ? '1px solid rgba(141,182,255,0.32)'
                      : '1px solid rgba(190,202,255,0.14)',
                    boxShadow: project.isLiveProject
                      ? '0 0 40px rgba(122,135,255,0.08)'
                      : 'none',
                  }}
                >
                  <div
                    className="h-1"
                    style={{
                      background: project.isLiveProject
                        ? 'linear-gradient(90deg, #4f5fff, #7a87ff, #8db6ff)'
                        : 'linear-gradient(90deg, rgba(122,135,255,0.5), rgba(141,182,255,0.3))',
                    }}
                  />

                  {project.isLiveProject && (
                    <div
                      className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full z-10"
                      style={{
                        fontFamily: 'DM Mono, monospace',
                        fontSize: '9px',
                        fontWeight: 500,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: '#fef3c7',
                        background: 'rgba(245,158,11,0.15)',
                        border: '1px solid rgba(245,158,11,0.3)',
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block"
                        style={{ boxShadow: '0 0 6px rgba(251,191,36,0.8)' }}
                      />
                      Client Live
                    </div>
                  )}

                  <div className="p-6 sm:p-8 flex-grow">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '10px',
                          color: '#737da9',
                          letterSpacing: '0.14em',
                        }}
                      >
                        {project.index}
                      </span>
                      <span
                        className="flex items-center gap-1.5"
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '10px',
                          fontWeight: 500,
                          color: '#8db6ff',
                          letterSpacing: '0.18em',
                          textTransform: 'uppercase',
                        }}
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        {project.category}
                      </span>
                    </div>

                    <h3
                      className="group-hover:text-[#9faeff] transition-colors mb-3"
                      style={{
                        fontFamily: 'Manrope, system-ui, sans-serif',
                        fontSize: project.isLiveProject ? 'clamp(1.6rem, 3.5vw, 2.8rem)' : 'clamp(1.3rem, 2.2vw, 1.8rem)',
                        fontWeight: 500,
                        letterSpacing: '-0.05em',
                        lineHeight: 1.05,
                        color: '#eef0f8',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mb-5"
                      style={{
                        fontFamily: 'Manrope, system-ui, sans-serif',
                        fontSize: '0.88rem',
                        color: '#aeb3c8',
                        lineHeight: 1.65,
                      }}
                    >
                      {project.description}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {project.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="flex items-start">
                          <span
                            style={{
                              color: '#7a87ff',
                              fontFamily: 'DM Mono, monospace',
                              marginRight: '0.6rem',
                              marginTop: '0.05rem',
                            }}
                          >
                            ↳
                          </span>
                          <span
                            style={{
                              fontFamily: 'Manrope, system-ui, sans-serif',
                              fontSize: '0.82rem',
                              color: '#b4b9cf',
                              lineHeight: 1.55,
                            }}
                          >
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className="flex flex-wrap gap-2 pt-3"
                      style={{ borderTop: '1px solid rgba(190,202,255,0.08)' }}
                    >
                      {project.technologies.map((technology, techIndex) => (
                        <TechBadge key={techIndex} name={technology} />
                      ))}
                    </div>
                  </div>

                  <div
                    className="px-6 sm:px-8 py-4 flex flex-wrap gap-3"
                    style={{
                      borderTop: '1px solid rgba(190,202,255,0.08)',
                      background: 'rgba(5,8,23,0.3)',
                    }}
                  >
                    {project.github && (
                      <button
                        className="cursor-pointer flex items-center gap-1.5 transition-all hover:-translate-y-0.5"
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '11px',
                          fontWeight: 500,
                          letterSpacing: '0.1em',
                          color: '#aeb0bb',
                          background: 'rgba(190,202,255,0.06)',
                          border: '1px solid rgba(190,202,255,0.18)',
                          borderRadius: '999px',
                          padding: '0.45rem 1rem',
                        }}
                        onClick={() => window.open(project.github, '_blank', 'noopener,noreferrer')}
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repository
                      </button>
                    )}
                    {project.demo && (
                      <button
                        className="cursor-pointer flex items-center gap-1.5 btn-gradient"
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '11px',
                          fontWeight: 500,
                          letterSpacing: '0.1em',
                          padding: '0.45rem 1rem',
                        }}
                        onClick={() => window.open(project.demo, '_blank', 'noopener,noreferrer')}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Platform
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
