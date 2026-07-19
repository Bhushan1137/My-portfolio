import { motion } from 'framer-motion';
import { Wrench, Layout, Server, Database, Terminal, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'TypeScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Material UI',
      'Bootstrap',
    ],
  },
  {
    title: 'Backend Development',
    icon: Server,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'SSR / SSG / ISR',
      'Authentication (Auth/JWT)',
      'Socket.IO / WebSockets',
    ],
  },
  {
    title: 'Database & Cloud',
    icon: Database,
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    skills: [
      'MongoDB',
      'Firebase (Auth & Firestore)',
      'AWS S3',
      'AWS CloudFront CDN',
    ],
  },
  {
    title: 'Tools & CMS Platforms',
    icon: Terminal,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
    skills: [
      'Strapi (CMS)',
      'Git',
      'GitHub',
      'Postman',
      'Vercel',
    ],
  },
  {
    title: 'Professional & Soft Skills',
    icon: Lightbulb,
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    skills: [
      'Quick Learner',
      'Analytical Thinking',
      'Agile / Scrum Development',
      'Continuous Learning',
      'Adaptability & Teamwork',
    ],
  },
];

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-32 bg-muted/20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Wrench className="w-3.5 h-3.5" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Technical <span className="gradient-text">Skills</span> & Tools
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Technologies, frameworks, and methodologies I leverage daily to build high-performance web applications.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="glass-panel h-full border border-border/50 hover:border-primary/40 transition-all duration-300 hover:shadow-xl group">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3 mb-5">
                      <div className={`p-3 rounded-xl ${category.bgColor} ${category.color} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground">
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skillIndex}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1.5 bg-secondary/80 hover:bg-primary hover:text-primary-foreground text-secondary-foreground rounded-lg text-xs font-semibold transition-all border border-border/40 shadow-sm cursor-default"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
