import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, FolderGit2, Star, Sparkles, Layers } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/Card';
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
    title: 'GYNOVEDA MARKETING WEBSITE',
    category: 'Live Project',
    isLiveProject: true,
    description:
      'A production-grade healthcare marketing platform built with Next.js, React.js, TypeScript, and Strapi CMS. Delivering high-performance, SEO-optimized dynamic pages with SSG, SSR, and ISR rendering.',
    highlights: [
      'Built dynamic pages integrating Strapi CMS with REST APIs and TypeScript modeling',
      'Server-Side Rendering (SSR) & Incremental Static Regeneration (ISR) for SEO & speed',
      'Optimized Core Web Vitals via AWS S3 & CloudFront CDN asset caching strategies',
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
    <section id="projects" className="py-20 sm:py-24 lg:py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Projects & <span className="gradient-text">Live Work</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Showcase of production-grade client platforms and full-stack personal web applications.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {(['All', 'Live Project', 'Full Stack', 'Frontend'] as Category[]).map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 ${
                activeFilter === category
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-105'
                  : 'bg-secondary/70 hover:bg-secondary text-secondary-foreground border border-border/40'
              }`}
            >
              {category === 'Live Project' && <Sparkles className="w-3.5 h-3.5 inline mr-1 text-yellow-400" />}
              {category}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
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
                <Card
                  className={`glass-panel h-full flex flex-col border transition-all duration-300 hover:shadow-2xl relative overflow-hidden group ${
                    project.isLiveProject
                      ? 'border-primary/50 ring-2 ring-primary/20 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-transparent'
                      : 'border-border/50 hover:border-primary/40'
                  }`}
                >
                  {project.isLiveProject && (
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-primary to-purple-600 text-white text-[11px] font-extrabold uppercase px-4 py-1.5 rounded-bl-xl shadow-md flex items-center space-x-1">
                      <Star className="w-3 h-3 fill-current" />
                      <span>Client Live Project</span>
                    </div>
                  )}

                  <CardHeader className="pb-3 pt-6 px-6 sm:px-8">
                    <div className="flex items-center space-x-2 text-xs font-bold text-primary uppercase tracking-wider mb-1">
                      <Layers className="w-3.5 h-3.5" />
                      <span>{project.category}</span>
                    </div>
                    <CardTitle className="text-xl sm:text-2xl font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground leading-relaxed pt-1">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex-grow px-6 sm:px-8 py-2">
                    {/* Key Highlights */}
                    <div className="mb-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-foreground/80 mb-2">
                        Key Engineering Highlights:
                      </h4>
                      <ul className="space-y-1.5">
                        {project.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="text-xs sm:text-sm text-muted-foreground flex items-start">
                            <span className="text-primary font-bold mr-2">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2.5 py-1 bg-secondary text-secondary-foreground rounded-md text-xs font-medium border border-border/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="px-6 sm:px-8 pt-4 pb-6 gap-3 border-t border-border/30">
                    {project.github && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-lg text-xs font-semibold"
                        onClick={() => window.open(project.github, '_blank', 'noopener,noreferrer')}
                      >
                        <Github className="mr-1.5 h-4 w-4" />
                        Code Repository
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        variant="default"
                        size="sm"
                        className="rounded-lg text-xs font-semibold shadow-md shadow-primary/20"
                        onClick={() => window.open(project.demo, '_blank', 'noopener,noreferrer')}
                      >
                        <ExternalLink className="mr-1.5 h-4 w-4" />
                        Live Demo
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
