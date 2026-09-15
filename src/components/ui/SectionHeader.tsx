import { motion } from 'framer-motion';
import { fadeUpVariants } from '../../lib/animations';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  className = 'mb-20 text-center',
}: SectionHeaderProps) {
  return (
    <motion.div
      custom={0}
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className={className}
    >
      <div className="section-eyebrow mb-4 justify-center">
        <span>{eyebrow}</span>
      </div>
      <h2 className="section-title text-foreground dark:text-[#eef0f8]">
        {title} {highlight && <em>{highlight}</em>}
      </h2>
      <div
        className="w-16 h-px mt-6 mx-auto"
        style={{ background: 'linear-gradient(90deg, transparent, #7a87ff, transparent)' }}
      />
      {description && (
        <p className="section-description mt-6">
          {description}
        </p>
      )}
    </motion.div>
  );
}
