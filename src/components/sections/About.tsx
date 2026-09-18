import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { GraduationCap, Award, Briefcase, Code2, MapPin } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { SPRING_EASING, fadeUpVariants } from '../../lib/animations';

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

interface CertificationItem {
  title: string;
  issuer: string;
  details: string;
}

interface StatMetric {
  label: string;
  value: string;
  suffix: string;
  icon: typeof Briefcase;
}

const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: SPRING_EASING } },
};

const educationList: EducationItem[] = [
  { degree: 'Master of Computer Applications (MCA)', institution: 'Shri Vaishnav Institute of Management, Indore', period: '2022 – 2024' },
  { degree: 'Bachelor of Science (B.Sc)', institution: 'Seva Sadan Mahavidyalaya, Burhanpur', period: '2019 – 2022' },
  { degree: 'Higher Secondary Certificate (HSC - XII)', institution: "St. Xavier's International School, Burhanpur", period: '2018 – 2019' },
  { degree: 'Secondary School Certificate (SSC - X)', institution: "St. Xavier's International School, Burhanpur", period: '2016 – 2017' },
];

const certificationsList: CertificationItem[] = [
  { title: 'MERN Stack Development', issuer: 'Crush IT Techno', details: 'Specialized in React.js for frontend building dynamic user interfaces, Node.js for server-side logic, and MongoDB database management integration.' },
  { title: 'C, C++ and JAVA Certification', issuer: 'IIT Bombay (Spoken Tutorial Program)', details: 'Completed comprehensive programming certification conducted by IIT Bombay covering strong computer science fundamentals and language implementations.' },
];

const profileStats: StatMetric[] = [
  { label: 'Experience', value: '1.5+', suffix: 'Year', icon: Briefcase },
  { label: 'Live & Projects', value: '5+', suffix: 'Apps', icon: Code2 },
  { label: 'Highest Education', value: 'MCA', suffix: 'Degree', icon: GraduationCap },
  { label: 'Location', value: 'Indore', suffix: 'IN', icon: MapPin },
];

function AnimatedCounter({ value, suffix }: { value: string; suffix: string }) {
  const counterRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(counterRef, { once: true });
  const [displayedValue, setDisplayedValue] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    const numericTarget = parseInt(value, 10);
    if (isNaN(numericTarget)) {
      setDisplayedValue(value);
      return;
    }
    let currentStep = 0;
    const duration = 1200;
    const stepInterval = duration / numericTarget;
    const timer = setInterval(() => {
      currentStep++;
      setDisplayedValue(`${currentStep}+`);
      if (currentStep >= numericTarget) {
        clearInterval(timer);
        setDisplayedValue(value);
      }
    }, stepInterval);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={counterRef}>
      <span
        style={{
          fontFamily: 'Manrope, system-ui, sans-serif',
          fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
          fontWeight: 600,
          color: '#eef0f8',
          letterSpacing: '-0.04em',
        }}
      >
        {displayedValue}
      </span>
      <span
        style={{
          fontFamily: 'DM Mono, monospace',
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.12em',
          color: '#8790b4',
          marginLeft: '0.4rem',
        }}
      >
        {suffix}
      </span>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28 lg:py-36 relative overflow-hidden section-container">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Profile Background"
          title="About"
          highlight="Me"
        />

        <div className="max-w-5xl mx-auto space-y-12">
          <motion.div
            custom={0.1}
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-10 glow-card">
              <p className="eyebrow-label mb-6">
                Career Summary
              </p>
              <p
                className="mb-4"
                style={{
                  color: '#aeb0bb',
                  fontFamily: 'Manrope, system-ui, sans-serif',
                  fontSize: 'clamp(1rem, 1.4vw, 1.18rem)',
                  lineHeight: 1.7,
                }}
              >
                Full Stack Developer with{' '}
                <strong style={{ color: '#eef0f8', fontWeight: 600 }}>1.5+ year of experience</strong>{' '}
                developing responsive and scalable web applications using{' '}
                <strong style={{ color: '#eef0f8', fontWeight: 600 }}>
                  React.js, Next.js 14, TypeScript, Node.js, and MongoDB
                </strong>.
              </p>
              <p
                style={{
                  color: '#aeb0bb',
                  fontFamily: 'Manrope, system-ui, sans-serif',
                  fontSize: 'clamp(1rem, 1.4vw, 1.18rem)',
                  lineHeight: 1.7,
                }}
              >
                Experienced in building production-ready front-end applications, integrating REST APIs and CMS
                platforms (such as <strong style={{ color: '#eef0f8', fontWeight: 600 }}>Strapi</strong>), and optimizing application
                performance with AWS S3 and CloudFront CDN. Proficient in Git, Firebase, Material UI,
                and modern JavaScript technologies.
              </p>

              <div
                className="mt-10"
                style={{
                  fontFamily: 'Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: '1.4rem',
                  color: '#aeb8e8',
                  letterSpacing: '-0.02em',
                }}
              >
                — Bhushan Mahajan
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {profileStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div key={index} variants={staggerItemVariants}>
                  <div className="glass-panel rounded-2xl p-5 text-center glow-card group">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-110"
                      style={{
                        background: 'linear-gradient(135deg, rgba(122,135,255,0.2), rgba(141,182,255,0.1))',
                        border: '1px solid rgba(190,202,255,0.2)',
                      }}
                    >
                      <Icon className="w-4 h-4" style={{ color: '#9faeff' }} />
                    </div>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    <div
                      style={{
                        fontFamily: 'DM Mono, monospace',
                        fontSize: '9px',
                        fontWeight: 500,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: '#8790b4',
                        marginTop: '0.3rem',
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              custom={0.16}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-8 h-full glow-card">
                <div
                  className="flex items-center gap-3 mb-6 pb-4"
                  style={{ borderBottom: '1px solid rgba(190,202,255,0.1)' }}
                >
                  <div
                    className="p-2.5 rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(79,95,255,0.25), rgba(122,135,255,0.15))',
                      border: '1px solid rgba(190,202,255,0.2)',
                    }}
                  >
                    <GraduationCap className="w-5 h-5" style={{ color: '#9faeff' }} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'Manrope, system-ui, sans-serif',
                        fontSize: '1.05rem',
                        fontWeight: 600,
                        color: '#eef0f8',
                        margin: 0,
                      }}
                    >
                      Education
                    </h3>
                    <p
                      style={{
                        fontFamily: 'DM Mono, monospace',
                        fontSize: '9px',
                        letterSpacing: '0.14em',
                        color: '#737da9',
                        textTransform: 'uppercase',
                        marginTop: '2px',
                      }}
                    >
                      Academic qualifications
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {educationList.map((edu, index) => (
                    <div
                      key={index}
                      className="relative pl-6"
                      style={{ borderLeft: '1px solid rgba(89,101,143,0.5)' }}
                    >
                      <div
                        className="absolute top-1 rounded-full"
                        style={{
                          left: '-5px',
                          width: '9px',
                          height: '9px',
                          background: 'linear-gradient(135deg, #7a87ff, #8db6ff)',
                        }}
                      />
                      <h4
                        style={{
                          fontFamily: 'Manrope, system-ui, sans-serif',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: '#eef0f8',
                          marginBottom: '2px',
                        }}
                      >
                        {edu.degree}
                      </h4>
                      <p
                        style={{
                          fontFamily: 'Manrope, system-ui, sans-serif',
                          fontSize: '0.8rem',
                          color: '#aeb3c8',
                          marginBottom: '2px',
                        }}
                      >
                        {edu.institution}
                      </p>
                      <span
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '10px',
                          fontWeight: 500,
                          color: '#737da9',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              custom={0.22}
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="glass-panel rounded-2xl p-6 sm:p-8 h-full glow-card">
                <div
                  className="flex items-center gap-3 mb-6 pb-4"
                  style={{ borderBottom: '1px solid rgba(190,202,255,0.1)' }}
                >
                  <div
                    className="p-2.5 rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(122,135,255,0.25), rgba(163,168,255,0.15))',
                      border: '1px solid rgba(190,202,255,0.2)',
                    }}
                  >
                    <Award className="w-5 h-5" style={{ color: '#9faeff' }} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'Manrope, system-ui, sans-serif',
                        fontSize: '1.05rem',
                        fontWeight: 600,
                        color: '#eef0f8',
                        margin: 0,
                      }}
                    >
                      Certifications
                    </h3>
                    <p
                      style={{
                        fontFamily: 'DM Mono, monospace',
                        fontSize: '9px',
                        letterSpacing: '0.14em',
                        color: '#737da9',
                        textTransform: 'uppercase',
                        marginTop: '2px',
                      }}
                    >
                      Professional development
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {certificationsList.map((cert, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl transition-colors"
                      style={{
                        background: 'rgba(122,135,255,0.05)',
                        border: '1px solid rgba(190,202,255,0.12)',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '9px',
                          fontWeight: 500,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: '#8db6ff',
                          display: 'block',
                          marginBottom: '4px',
                        }}
                      >
                        {cert.issuer}
                      </span>
                      <h4
                        style={{
                          fontFamily: 'Manrope, system-ui, sans-serif',
                          fontSize: '0.95rem',
                          fontWeight: 600,
                          color: '#eef0f8',
                          marginBottom: '6px',
                        }}
                      >
                        {cert.title}
                      </h4>
                      <p
                        style={{
                          fontFamily: 'Manrope, system-ui, sans-serif',
                          fontSize: '0.82rem',
                          color: '#aeb3c8',
                          lineHeight: 1.6,
                        }}
                      >
                        {cert.details}
                      </p>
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
