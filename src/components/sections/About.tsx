import { motion } from 'framer-motion';
import { User, GraduationCap, Award, MapPin, Briefcase, Code2, Sparkles } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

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
    details: 'Specialized in React.js for frontend building dynamic user interfaces, Node.js for server-side logic, and MongoDB database management integration.',
  },
  {
    title: 'C, C++ and JAVA Certification',
    issuer: 'IIT Bombay (Spoken Tutorial Program)',
    details: 'Completed comprehensive programming certification conducted by IIT Bombay covering strong computer science fundamentals and language implementations.',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <User className="w-3.5 h-3.5" />
            <span>Profile Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        {/* Bio & Stats Grid */}
        <div className="max-w-5xl mx-auto space-y-12">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="glass-panel border-border/60 shadow-lg">
              <CardContent className="p-6 sm:p-10">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold">Career Summary</h3>
                </div>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
                  Full Stack Developer with <strong>1+ year of experience</strong> in developing responsive and scalable web applications using <strong>React.js, Next.js, TypeScript, Node.js, and MongoDB</strong>.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  Experienced in building production-ready front-end applications, integrating REST APIs and CMS platforms (such as <strong>Strapi</strong>), and optimizing application performance with AWS S3 and CloudFront CDN asset delivery. Proficient in Git, Firebase, Material UI, and modern JavaScript technologies with a strong commitment to clean code and continuous learning.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Experience', value: '1+ Year', icon: Briefcase, color: 'text-indigo-500' },
              { label: 'Live & Projects', value: '4+ Apps', icon: Code2, color: 'text-purple-500' },
              { label: 'Highest Education', value: 'MCA Degree', icon: GraduationCap, color: 'text-pink-500' },
              { label: 'Location', value: 'Indore, IN', icon: MapPin, color: 'text-emerald-500' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Card className="glass-panel text-center p-5 border-border/50 hover:border-primary/40 transition-all hover:-translate-y-1">
                    <CardContent className="p-0">
                      <Icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                      <div className="text-xl sm:text-2xl font-extrabold text-foreground mb-0.5">
                        {stat.value}
                      </div>
                      <div className="text-xs font-semibold text-muted-foreground">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Education & Certifications Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="glass-panel h-full border-border/60 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-border/40">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Education</h3>
                      <p className="text-xs text-muted-foreground">Academic qualifications</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {educationList.map((edu, index) => (
                      <div key={index} className="relative pl-6 border-l-2 border-primary/30 last:border-l-2">
                        <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-primary"></div>
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-sm sm:text-base text-foreground">
                            {edu.degree}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                          {edu.institution}
                        </p>
                        <span className="text-[11px] font-semibold text-muted-foreground/80">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Certifications Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="glass-panel h-full border-border/60 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-border/40">
                    <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Certifications</h3>
                      <p className="text-xs text-muted-foreground">Professional development</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {certificationsList.map((cert, index) => (
                      <div key={index} className="p-4 rounded-xl bg-secondary/50 border border-border/40">
                        <span className="text-xs font-bold text-primary block mb-1">
                          {cert.issuer}
                        </span>
                        <h4 className="font-bold text-base text-foreground mb-2">
                          {cert.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {cert.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
