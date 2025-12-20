'use client';

import { SessionProvider } from 'next-auth/react';
import { AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';

import PageTransition from '@/components/page-transition';
import { ToastProvider } from '@/components/toast';

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SessionProvider>
      <ToastProvider>
        <AnimatePresence mode="wait">
          <PageTransition key={pathname}>{children}</PageTransition>
        </AnimatePresence>
      </ToastProvider>
    </SessionProvider>
  );
}
