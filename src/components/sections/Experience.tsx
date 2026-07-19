import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Building2, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

const experiences = [
  {
    role: 'Software Developer – SDE I',
    company: 'Pixel Technologies Pvt Ltd',
    location: 'Indore, MP',
    period: 'Sep 2025 – Present',
    type: 'Full-time',
    description: [
      'Develop and maintain production-grade web applications using React.js, Next.js, TypeScript, JavaScript (ES6+), and Tailwind CSS with reusable component design.',
      'Integrating Strapi CMS for client applications handling dynamic content, API data fetching, and content modeling.',
      'Contribute to both frontend and backend development including REST API integration, authentication workflows, and server endpoints.',
      'Optimize application performance through code splitting, lazy loading, image optimization, caching strategies, and Core Web Vitals improvements.',
      'Manage static assets and CDN deployments using AWS services such as S3 and CloudFront.',
      'Collaborate using Git/GitHub in an Agile environment with continuous code reviews, feature development, and bug fixes.',
    ],
    tech: ['React.js', 'Next.js', 'TypeScript', 'Strapi CMS', 'Tailwind CSS', 'AWS S3', 'CloudFront', 'Node.js', 'REST APIs', 'Git'],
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
    <section id="experience" className="py-20 sm:py-24 lg:py-32 relative overflow-hidden bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Path</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Hands-on professional engineering experience delivering production web applications and CMS-backed scalable platforms.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Timeline Bar */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/80 via-primary/30 to-transparent"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-0 md:pl-16"
              >
                {/* Timeline Icon Node */}
                <div className="hidden md:flex absolute left-5 top-6 transform -translate-x-1/2 w-7 h-7 rounded-full bg-primary text-primary-foreground items-center justify-center ring-4 ring-background shadow-md">
                  <Briefcase className="w-3.5 h-3.5" />
                </div>

                <Card className="glass-panel border border-border/50 hover:border-primary/40 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-border/40">
                      <div>
                        <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-md bg-primary/10 text-primary mb-2">
                          {exp.type}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center font-medium text-foreground">
                            <Building2 className="w-4 h-4 mr-1 text-primary" />
                            {exp.company}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-3.5 h-3.5 mr-1" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center text-sm font-medium text-primary bg-accent px-3 py-1.5 rounded-lg border border-accent/60 self-start sm:self-auto">
                        <Calendar className="w-4 h-4 mr-1.5" />
                        {exp.period}
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-6 text-sm sm:text-base text-muted-foreground">
                      {exp.description.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mr-2.5 mt-1" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-2 border-t border-border/30">
                      {exp.tech.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
