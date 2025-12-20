'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { motionTokens } from '@/lib/motion';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.standard }}
    >
      {children}
    </motion.div>
  );
}
