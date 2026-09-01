import { motion } from 'framer-motion';
import { Wrench, Layout, Server, Database, Terminal, Lightbulb } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    gradient: 'from-indigo-600 to-violet-600',
    skills: [
      'React.js',
      'Next.js 14',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'HeroUI',
      'Material UI',
      'Framer Motion',
      'GSAP',
      'HTML5 / CSS3',
    ],
  },
  {
    title: 'Backend & Data Pipelines',
    icon: Server,
    gradient: 'from-purple-600 to-pink-600',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'React Query',
      'SSR / SSG / ISR',
      'i18n & RTL',
      'MDX & Contentlayer2',
      'Socket.IO',
      'Auth / JWT',
    ],
  },
  {
    title: 'Database & Cloud Ecosystem',
    icon: Database,
    gradient: 'from-pink-600 to-rose-600',
    skills: [
      'MongoDB',
      'Firebase (Auth & Firestore)',
      'AWS S3',
      'AWS CloudFront CDN',
      'Vercel',
    ],
  },
  {
    title: 'Tools & CMS Platforms',
    icon: Terminal,
    gradient: 'from-emerald-600 to-teal-600',
    skills: [
      'Strapi CMS',
      'Git & GitHub',
      'Postman',
      'Core Web Vitals',
      'Programmatic SEO',
    ],
  },
  {
    title: 'Professional & Soft Skills',
    icon: Lightbulb,
    gradient: 'from-amber-600 to-orange-600',
    skills: [
      'Quick Learner',
      'Analytical Thinking',
      'Agile / Scrum Sprints',
      'Continuous Learning',
      'Team Collaboration',
    ],
  },
];

export function Skills() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-badge mx-auto mb-4">
            <Wrench className="w-3.5 h-3.5 text-indigo-600 dark:text-primary" />
            <span>Core Competencies</span>
          </div>
          <h2 className="section-title mb-4 text-slate-900 dark:text-foreground">
            Technical <span className="gradient-text">Skills</span> & Tools
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-4" />
          <p className="section-description">
            Technologies, frameworks, and methodologies I leverage daily to build high-performance web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div key={index} variants={fadeUp}>
                <div className="glass-panel rounded-2xl h-full glow-card group overflow-hidden border-slate-200 dark:border-border/40">
                  {/* Gradient top accent */}
                  <div className={`h-1 bg-gradient-to-r ${category.gradient}`} />

                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-5">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${category.gradient} group-hover:scale-110 transition-transform shadow-md shadow-indigo-500/20 text-white`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-foreground">{category.title}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skillIndex}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1.5 bg-slate-100 dark:bg-secondary/50 hover:bg-indigo-600 hover:text-white dark:hover:bg-primary dark:hover:text-white text-slate-700 dark:text-muted-foreground rounded-lg text-xs font-semibold transition-all border border-slate-200 dark:border-border/30 shadow-xs cursor-default"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
