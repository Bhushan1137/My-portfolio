import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Building2, CheckCircle2 } from 'lucide-react';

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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-badge mx-auto mb-4">
            <Briefcase className="w-3.5 h-3.5 text-indigo-600 dark:text-primary" />
            <span>Career Path</span>
          </div>
          <h2 className="section-title mb-4 text-slate-900 dark:text-foreground">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-4" />
          <p className="section-description">
            Hands-on professional engineering experience delivering production web applications and CMS-backed scalable platforms.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Glowing timeline bar */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5">
            <div className="w-full h-full bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent" />
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-indigo-500/40 to-transparent blur-xs" />
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-0 md:pl-16"
              >
                {/* Timeline node */}
                <div className="hidden md:flex absolute left-8 top-6 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 items-center justify-center ring-4 ring-white dark:ring-background shadow-md shadow-indigo-500/30">
                  <Briefcase className="w-4 h-4 text-white" />
                </div>

                {/* Experience card */}
                <div className="glass-panel rounded-2xl overflow-hidden glow-card group border-slate-200 dark:border-border/40">
                  {/* Gradient top border */}
                  <div className="h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600" />

                  <div className="p-6 sm:p-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-4 border-b border-slate-200 dark:border-border/30">
                      <div>
                        <span className="inline-block text-[11px] font-bold px-3 py-1 rounded-md bg-indigo-50 dark:bg-primary/15 text-indigo-700 dark:text-primary border border-indigo-200/80 dark:border-transparent uppercase tracking-wider mb-2">
                          {exp.type}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-foreground group-hover:text-indigo-600 dark:group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-muted-foreground mt-1.5">
                          <span className="flex items-center font-semibold text-slate-800 dark:text-foreground/80">
                            <Building2 className="w-4 h-4 mr-1.5 text-indigo-600 dark:text-primary" />
                            {exp.company}
                          </span>
                          <span className="flex items-center font-medium">
                            <MapPin className="w-3.5 h-3.5 mr-1 text-slate-500 dark:text-muted-foreground" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center text-xs font-mono font-bold text-indigo-700 dark:text-primary bg-indigo-50 dark:bg-primary/10 px-3.5 py-2 rounded-xl border border-indigo-200/80 dark:border-primary/20 self-start sm:self-auto shadow-xs">
                        <Calendar className="w-3.5 h-3.5 mr-1.5" />
                        {exp.period}
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-2.5 mb-6 text-sm sm:text-base text-slate-600 dark:text-muted-foreground">
                      {exp.description.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start">
                          <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-electric-cyan shrink-0 mr-2.5 mt-0.5" />
                          <span className="leading-relaxed font-normal">{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-200 dark:border-border/20">
                      {exp.tech.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded-lg bg-slate-100 dark:bg-secondary/50 text-slate-700 dark:text-muted-foreground hover:text-indigo-600 dark:hover:text-foreground hover:bg-indigo-50 dark:hover:bg-primary/15 border border-slate-200 dark:border-border/30 hover:border-indigo-300 transition-all cursor-default shadow-xs"
                        >
                          {t}
                        </span>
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
