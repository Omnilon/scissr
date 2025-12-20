'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { motionTokens } from '@/lib/motion';
import { cn } from '@/lib/utils';

export function Modal({
  open,
  onClose,
  children,
  className,
  title
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  title?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6 py-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={reduceMotion ? { duration: 0 } : { duration: motionTokens.duration.base }}
            onClick={(event) => event.stopPropagation()}
            className={cn(
              'glass-panel w-full max-w-3xl rounded-2xl border border-white/10 p-6 shadow-panel',
              className
            )}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
