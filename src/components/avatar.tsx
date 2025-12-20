import Image from 'next/image';

import { cn } from '@/lib/utils';

export function Avatar({
  src,
  alt,
  size = 48,
  className
}: {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-full border border-white/10 bg-surface',
        className
      )}
      style={{ width: size, height: size }}
    >
      <Image src={src} alt={alt} fill sizes={`${size}px`} className="object-cover" />
    </div>
  );
}
