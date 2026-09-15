import type { Variants } from 'framer-motion';

export const SPRING_EASING = [0.22, 1, 0.36, 1] as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: SPRING_EASING,
      delay,
    },
  }),
};
