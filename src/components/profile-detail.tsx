'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Modal } from '@/components/modal';
import { ReportModal } from '@/components/report-modal';

type Tag = { tag: { name: string } };

type ProfileDetailProps = {
  profile: {
    id: string;
    userId: string;
    displayName: string;
    age: number;
    location: string | null;
    verified: boolean;
    onlineStatus: string;
    bio: string;
    lookingFor: string;
    photos: { url: string }[];
    tags: Tag[];
  } | null;
  open: boolean;
  onClose: () => void;
};

export function ProfileDetail({ profile, open, onClose }: ProfileDetailProps) {
  if (!profile) return null;
  const photo = profile.photos[0]?.url ?? '/avatars/grad-2.svg';
  const [reportOpen, setReportOpen] = useState(false);

  return (
    <Modal open={open} onClose={onClose} className="max-w-4xl">
      <motion.div layoutId={`profile-${profile.id}`} className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10">
          <Image src={photo} alt={profile.displayName} fill className="object-cover" />
          <div className="absolute left-4 top-4 flex gap-2">
            <Badge label={profile.verified ? 'Verified' : 'Standard'} variant={profile.verified ? 'accent' : 'default'} />
            <Badge label={profile.onlineStatus === 'ONLINE' ? 'Online' : 'Idle'} />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-2xl font-semibold">
                {profile.displayName}, {profile.age}
              </div>
              <div className="text-sm text-muted">{profile.location ?? 'Region hidden'}</div>
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted">Scisr</div>
          </div>
          <p className="text-sm text-muted">{profile.bio}</p>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs uppercase tracking-[0.2em] text-muted">Looking for</div>
            <div className="mt-2 text-sm text-text">{profile.lookingFor}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.tags.map((tag) => (
              <Chip key={tag.tag.name} label={tag.tag.name} />
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-3">
            <Button>Message</Button>
            <Button variant="secondary">Save</Button>
            <Button variant="ghost">Block</Button>
            <Button variant="outline" onClick={() => setReportOpen(true)}>Report</Button>
          </div>
        </div>
      </motion.div>
      <ReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        targetUserId={profile.userId}
      />
    </Modal>
  );
}
