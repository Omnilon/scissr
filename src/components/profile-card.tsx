'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

import { Badge } from '@/components/badge';
import { BracketFrame } from '@/components/bracket-frame';
import { Chip } from '@/components/chip';
import { Button } from '@/components/button';
import { cn } from '@/lib/utils';

type Tag = { tag: { name: string } };

type ProfileCardProps = {
  profile: {
    id: string;
    displayName: string;
    age: number;
    location: string | null;
    verified: boolean;
    onlineStatus: string;
    photos: { url: string }[];
    tags: Tag[];
  };
  onOpen: (id: string) => void;
  onHide?: (id: string) => void;
  onSave?: (id: string) => void;
  onMessage?: (id: string) => void;
};

export function ProfileCard({ profile, onOpen, onHide, onSave, onMessage }: ProfileCardProps) {
  const photo = profile.photos[0]?.url ?? '/avatars/grad-1.svg';
  const tags = profile.tags.slice(0, 3).map((item) => item.tag.name);

  return (
    <motion.div
      layoutId={`profile-${profile.id}`}
      className="group relative h-full w-full cursor-pointer"
      onClick={() => onOpen(profile.id)}
    >
      <BracketFrame className="h-full rounded-2xl border border-white/10 bg-surface/70 p-4 transition group-hover:border-accent/40" glow>
        <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/10">
          <Image
            src={photo}
            alt={profile.displayName}
            fill
            sizes="240px"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-text">
              {profile.displayName}, {profile.age}
            </div>
            <div className="text-xs text-muted">{profile.location ?? 'Region hidden'}</div>
          </div>
          <Badge label={profile.verified ? 'Verified' : 'Standard'} variant={profile.verified ? 'accent' : 'default'} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Chip key={tag} label={tag} />
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span className={cn('inline-flex items-center gap-2', profile.onlineStatus === 'ONLINE' && 'text-accent')}>
            <span className={cn('h-2 w-2 rounded-full', profile.onlineStatus === 'ONLINE' ? 'bg-accent' : 'bg-white/20')} />
            {profile.onlineStatus === 'ONLINE' ? 'Online now' : 'Last active recently'}
          </span>
          <span className="font-mono">SAFE</span>
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
          <div className="pointer-events-auto flex gap-2">
            <Button size="sm" variant="primary">View</Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={(event) => {
                event.stopPropagation();
                onMessage?.(profile.id);
              }}
            >
              Message
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={(event) => {
                event.stopPropagation();
                onSave?.(profile.id);
              }}
            >
              Save
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={(event) => {
                event.stopPropagation();
                onHide?.(profile.id);
              }}
            >
              Hide
            </Button>
          </div>
        </div>
      </BracketFrame>
    </motion.div>
  );
}
