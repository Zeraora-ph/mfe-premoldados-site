import { motion } from 'framer-motion';

// Variantes de animação globais
export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export const pageTransition = {
  duration: 0.3,
  ease: 'easeInOut'
};

export const buttonVariants = {
  hover: { scale: 1.05 },
  tap: { scale: 0.95 }
};

export const cardVariants = {
  hover: { y: -5, scale: 1.02 },
  tap: { scale: 0.98 }
};

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};