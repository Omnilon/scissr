'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { AnimatePresence, motion } from 'framer-motion';

import { cn } from '@/lib/utils';

export type CommandItem = {
  label: string;
  href: string;
  keywords?: string[];
};

export function CommandPalette({
  items,
  className
}: {
  items: CommandItem[];
  className?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const groups = useMemo(() => items, [items]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            onClick={(event) => event.stopPropagation()}
            className={cn(
              'glass-panel w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 shadow-panel',
              className
            )}
          >
            <Command className="w-full">
              <div className="border-b border-white/10 px-4 py-3">
                <Command.Input
                  autoFocus
                  placeholder="Search Scisr"
                  className="w-full bg-transparent text-sm text-text outline-none placeholder:text-muted"
                />
              </div>
              <Command.List className="max-h-[320px] overflow-y-auto px-2 py-2">
                <Command.Empty className="px-4 py-6 text-center text-sm text-muted">
                  No matches.
                </Command.Empty>
                <Command.Group heading="Navigate" className="text-xs uppercase text-muted">
                  {groups.map((item) => (
                    <Command.Item
                      key={item.href}
                      value={`${item.label} ${item.keywords?.join(' ') ?? ''}`}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-text aria-selected:bg-white/5"
                      onSelect={() => {
                        setOpen(false);
                        router.push(item.href);
                      }}
                    >
                      {item.label}
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
