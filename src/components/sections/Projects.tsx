import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, FolderGit2, Star, Sparkles, Layers } from 'lucide-react';
import { Button } from '../ui/Button';

type Category = 'All' | 'Live Project' | 'Full Stack' | 'Frontend';

interface Project {
  title: string;
  category: 'Live Project' | 'Full Stack' | 'Frontend';
  isLiveProject?: boolean;
  description: string;
  highlights: string[];
  technologies: string[];
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: 'DUOCHAT – AI AUTOMATION PLATFORM',
    category: 'Live Project',
    isLiveProject: true,
    description:
      'A multi-channel AI automation platform supporting WhatsApp, Instagram, AI Calling, Shopify, LinkedIn, and omni-channel messaging. High-performance marketing website with multilingual internationalization.',
    highlights: [
      'Developed and maintained high-performance marketing website using Next.js 14, TypeScript, React, and Tailwind CSS',
      'Implemented internationalization (i18n) for 15 languages, including full RTL language support',
      'Engineered scalable multilingual content pipelines with MDX and Contentlayer2 for documentation, blogs, and industry pages',
      'Integrated modern UI libraries and fluid animations using HeroUI, Framer Motion, and GSAP',
      'Contributed to robust SEO infrastructure: dynamic sitemaps, hreflang support, structured data (JSON-LD), and programmatic SEO',
    ],
    technologies: ['Next.js 14', 'TypeScript', 'React', 'Tailwind CSS', 'React Query', 'HeroUI', 'Framer Motion', 'GSAP', 'MDX', 'i18n'],
    github: 'https://github.com/Bhushan1137/',
    demo: 'https://duochat.ai/',
  },
  {
    title: 'GYNOVEDA MARKETING WEBSITE',
    category: 'Live Project',
    isLiveProject: true,
    description:
      'A production-grade healthcare marketing platform built with Next.js, React.js, TypeScript, and Strapi CMS. Delivering high-performance, SEO-optimized dynamic pages with SSG, SSR, and ISR rendering.',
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
    title: 'Movie Ticket Booking Web Application',
    category: 'Full Stack',
    description:
      'A BookMyShow-like platform built with React.js, Firebase (Auth & Firestore), and Material UI. Implemented Firestore transactions for seat reservation to prevent double booking, temporary seat-hold automatic expiration, and role-based navigation.',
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
    title: 'Rippletone - Musical Website',
    category: 'Full Stack',
    description:
      'A dynamic music streaming platform utilizing React.js for front-end and Node.js/Express.js for backend REST APIs. Implemented full CRUD operations for playlists and playback state with Context API.',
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
    category: 'Frontend',
    description:
      'Front-end hotel search and booking application built with ReactJS. Features interactive location filtering, star rating selection, and intuitive user interface.',
    highlights: [
      'Location and rating filter algorithms for fast search results',
      'Clean component architecture with responsive layout design',
    ],
    technologies: ['React.js', 'JavaScript', 'JSON Data', 'CSS3'],
    github: 'https://github.com/Bhushan1137/Hotel_Booking',
  },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Live Project') return project.isLiveProject;
    return project.category === activeFilter;
  });

  return (
    <section id="projects" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="section-badge mx-auto mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="section-title mb-4">
            Projects & <span className="gradient-text">Live Work</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-4" />
          <p className="section-description">
            Showcase of enterprise client platforms, AI automation platforms, and full-stack personal applications.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {(['All', 'Live Project', 'Full Stack', 'Frontend'] as Category[]).map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                activeFilter === category
                  ? 'btn-gradient font-bold shadow-md shadow-indigo-500/30 scale-105'
                  : 'bg-white/90 dark:bg-secondary/40 text-slate-700 dark:text-muted-foreground border border-slate-200 dark:border-border/40 hover:bg-slate-100 dark:hover:bg-secondary hover:text-indigo-600 dark:hover:text-foreground shadow-sm'
              }`}
            >
              {category === 'Live Project' && <Sparkles className="w-3.5 h-3.5 inline mr-1.5 text-amber-300" />}
              {category}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={project.isLiveProject ? 'md:col-span-2' : ''}
              >
                <div
                  className={`glass-panel rounded-2xl h-full flex flex-col overflow-hidden tilt-card group relative ${
                    project.isLiveProject
                      ? 'border-indigo-300/80 dark:border-primary/40 ring-1 ring-indigo-500/20 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-transparent'
                      : 'border-slate-200 dark:border-border/30 hover:border-indigo-400 dark:hover:border-primary/30'
                  } transition-all duration-300`}
                >
                  {/* Gradient top border */}
                  <div
                    className={`h-1.5 ${
                      project.isLiveProject
                        ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-electric-indigo dark:via-electric-violet dark:to-electric-cyan'
                        : 'bg-gradient-to-r from-indigo-500/60 to-violet-500/60'
                    }`}
                  />

                  {/* Live badge */}
                  {project.isLiveProject && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-full shadow-md flex items-center space-x-1.5 z-10 border border-white/20">
                      <Star className="w-3 h-3 fill-current text-white" />
                      <span>Client Live Project</span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6 sm:p-8 flex-grow">
                    <div className="flex items-center space-x-2 text-[11px] font-mono font-bold text-indigo-600 dark:text-primary uppercase tracking-widest mb-2">
                      <Layers className="w-3.5 h-3.5" />
                      <span>{project.category}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold mb-3 text-slate-900 dark:text-foreground group-hover:text-indigo-600 dark:group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-muted-foreground leading-relaxed mb-5 font-normal">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="mb-5">
                      <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-800 dark:text-foreground/80 mb-2.5">
                        Key Engineering Highlights:
                      </h4>
                      <ul className="space-y-2">
                        {project.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="text-xs sm:text-sm text-slate-600 dark:text-muted-foreground flex items-start">
                            <span className="text-indigo-600 dark:text-electric-cyan font-bold mr-2 mt-0.5">▸</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2.5 py-1 bg-slate-100 dark:bg-secondary/50 text-slate-700 dark:text-muted-foreground rounded-lg text-[11px] font-mono border border-slate-200 dark:border-border/30 hover:border-indigo-400 dark:hover:border-primary/40 hover:text-indigo-600 dark:hover:text-foreground transition-colors shadow-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-6 sm:px-8 py-4 border-t border-slate-200/80 dark:border-border/30 flex flex-wrap gap-3 bg-slate-50/70 dark:bg-secondary/10">
                    {project.github && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl text-xs font-semibold border-slate-300 dark:border-border/40 hover:border-indigo-500 hover:text-indigo-600 text-slate-800 dark:text-foreground bg-white dark:bg-transparent shadow-sm cursor-pointer"
                        onClick={() => window.open(project.github, '_blank', 'noopener,noreferrer')}
                      >
                        <Github className="mr-1.5 h-3.5 w-3.5" />
                        Repository
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        size="sm"
                        className="rounded-xl text-xs font-bold btn-gradient cursor-pointer"
                        onClick={() => window.open(project.demo, '_blank', 'noopener,noreferrer')}
                      >
                        <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                        Live Platform
                      </Button>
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
