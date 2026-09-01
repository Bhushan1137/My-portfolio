import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { User, GraduationCap, Award, MapPin, Briefcase, Code2, Sparkles } from 'lucide-react';

const educationList = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Shri Vaishnav Institute of Management, Indore',
    period: '2022 – 2024',
  },
  {
    degree: 'Bachelor of Science (B.Sc)',
    institution: 'Seva Sadan Mahavidyalaya, Burhanpur',
    period: '2019 – 2022',
  },
  {
    degree: 'Higher Secondary Certificate (HSC - XII)',
    institution: "St. Xavier's International School, Burhanpur",
    period: '2018 – 2019',
  },
  {
    degree: 'Secondary School Certificate (SSC - X)',
    institution: "St. Xavier's International School, Burhanpur",
    period: '2016 – 2017',
  },
];

const certificationsList = [
  {
    title: 'MERN Stack Development',
    issuer: 'Crush IT Techno',
    details:
      'Specialized in React.js for frontend building dynamic user interfaces, Node.js for server-side logic, and MongoDB database management integration.',
  },
  {
    title: 'C, C++ and JAVA Certification',
    issuer: 'IIT Bombay (Spoken Tutorial Program)',
    details:
      'Completed comprehensive programming certification conducted by IIT Bombay covering strong computer science fundamentals and language implementations.',
  },
];

const stats = [
  { label: 'Experience', value: '1.5+', suffix: 'Year', icon: Briefcase, color: 'from-indigo-600 to-violet-600' },
  { label: 'Live & Projects', value: '5+', suffix: 'Apps', icon: Code2, color: 'from-purple-600 to-pink-600' },
  { label: 'Highest Education', value: 'MCA', suffix: 'Degree', icon: GraduationCap, color: 'from-pink-600 to-rose-600' },
  { label: 'Location', value: 'Indore', suffix: 'IN', icon: MapPin, color: 'from-emerald-600 to-teal-600' },
];

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0, 0, 0.2, 1] } },
};

function AnimatedCounter({ value, suffix }: { value: string; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayed, setDisplayed] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    const num = parseInt(value);
    if (isNaN(num)) {
      setDisplayed(value);
      return;
    }
    let current = 0;
    const duration = 1200;
    const step = duration / num;
    const timer = setInterval(() => {
      current++;
      setDisplayed(`${current}+`);
      if (current >= num) {
        clearInterval(timer);
        setDisplayed(value);
      }
    }, step);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref}>
      <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-foreground">{displayed}</span>
      <span className="text-sm font-bold text-slate-500 dark:text-muted-foreground ml-1">{suffix}</span>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-badge mx-auto mb-4">
            <User className="w-3.5 h-3.5 text-indigo-600 dark:text-primary" />
            <span>Profile Background</span>
          </div>
          <h2 className="section-title mb-4 text-slate-900 dark:text-foreground">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto" />
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-10 glow-card border-slate-200 dark:border-border/40">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-primary/10 dark:text-primary shadow-xs">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-foreground">Career Summary</h3>
              </div>
              <p className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed mb-4 font-normal">
                Full Stack Developer with <strong className="text-slate-900 dark:text-foreground font-semibold">1.5+ year of experience</strong> in
                developing responsive and scalable web applications using{' '}
                <strong className="text-slate-900 dark:text-foreground font-semibold">React.js, Next.js 14, TypeScript, Node.js, and MongoDB</strong>.
              </p>
              <p className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground leading-relaxed font-normal">
                Experienced in building production-ready front-end applications, integrating REST APIs and CMS
                platforms (such as <strong className="text-slate-900 dark:text-foreground font-semibold">Strapi</strong>), and optimizing application
                performance with AWS S3 and CloudFront CDN asset delivery. Proficient in Git, Firebase, Material UI,
                and modern JavaScript technologies with a strong commitment to clean code and continuous learning.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div key={idx} variants={fadeUp}>
                  <div className="glass-panel rounded-2xl p-5 text-center glow-card group border-slate-200 dark:border-border/40">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-md shadow-indigo-500/20`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    <div className="text-xs font-bold text-slate-600 dark:text-muted-foreground mt-1">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-8 h-full glow-card border-slate-200 dark:border-border/40">
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-200 dark:border-border/40">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-foreground">Education</h3>
                    <p className="text-xs text-slate-500 dark:text-muted-foreground">Academic qualifications</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {educationList.map((edu, index) => (
                    <div key={index} className="relative pl-6 border-l-2 border-indigo-300 dark:border-primary/30">
                      <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/30" />
                      <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-foreground">{edu.degree}</h4>
                      <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-muted-foreground">{edu.institution}</p>
                      <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-muted-foreground/70">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-8 h-full glow-card border-slate-200 dark:border-border/40">
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-200 dark:border-border/40">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 shadow-md">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-foreground">Certifications</h3>
                    <p className="text-xs text-slate-500 dark:text-muted-foreground">Professional development</p>
                  </div>
                </div>

                <div className="space-y-5">
                  {certificationsList.map((cert, index) => (
                    <div key={index} className="p-4 rounded-xl bg-slate-50 dark:bg-secondary/30 border border-slate-200 dark:border-border/30 hover:border-indigo-400 dark:hover:border-primary/30 transition-colors shadow-xs">
                      <span className="text-xs font-bold text-indigo-600 dark:text-primary block mb-1">{cert.issuer}</span>
                      <h4 className="font-bold text-base text-slate-900 dark:text-foreground mb-2">{cert.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-muted-foreground leading-relaxed font-normal">{cert.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
