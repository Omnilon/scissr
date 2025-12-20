'use client';

import { useEffect, useState } from 'react';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Input, TextArea } from '@/components/input';
import { SegmentedControl } from '@/components/segmented-control';
import { useToast } from '@/components/toast';
import { tagList } from '@/lib/constants';

const lookingForOptions = [
  { value: 'FRIENDSHIP', label: 'Friendship' },
  { value: 'DATING', label: 'Dating' },
  { value: 'NETWORKING', label: 'Networking' },
  { value: 'OPEN', label: 'Open' }
];

export function ProfileEditor({ profile }: { profile: any }) {
  const { push } = useToast();
  const [displayName, setDisplayName] = useState(profile.displayName ?? '');
  const [age, setAge] = useState(profile.age ?? 21);
  const [location, setLocation] = useState(profile.location ?? '');
  const [bio, setBio] = useState(profile.bio ?? '');
  const [pronouns, setPronouns] = useState(profile.pronouns ?? '');
  const [lookingFor, setLookingFor] = useState(profile.lookingFor ?? 'DATING');
  const [showOnlineStatus, setShowOnlineStatus] = useState(profile.showOnlineStatus ?? true);
  const [showDistance, setShowDistance] = useState(profile.showDistance ?? true);
  const [messagePolicy, setMessagePolicy] = useState(profile.messagePolicy ?? 'EVERYONE');
  const [tags, setTags] = useState<string[]>(profile.tags?.map((tag: any) => tag.tag.name) ?? []);
  const [saving, setSaving] = useState(false);
  const [localPhotos, setLocalPhotos] = useState<string[]>([]);

  useEffect(() => {
    const cached = window.localStorage.getItem('scisr:localPhotos');
    if (cached) {
      setLocalPhotos(JSON.parse(cached));
    }
  }, []);

  async function handleSave() {
    if (age < 18) {
      push({ title: 'Age must be 18+', tone: 'warning' });
      return;
    }

    setSaving(true);
    const res = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        displayName,
        age,
        location,
        bio,
        pronouns,
        lookingFor,
        showOnlineStatus,
        showDistance,
        messagePolicy,
        tags
      })
    });
    setSaving(false);

    if (res.ok) {
      push({ title: 'Profile updated', description: 'Changes saved to Scisr.' });
    } else {
      push({ title: 'Update failed', description: 'Please try again.', tone: 'warning' });
    }
  }

  function handlePhotoUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result?.toString() ?? '';
      const next = [result, ...localPhotos].slice(0, 6);
      setLocalPhotos(next);
      window.localStorage.setItem('scisr:localPhotos', JSON.stringify(next));
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Display name</label>
          <Input value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted">Age</label>
            <Input type="number" min={18} value={age} onChange={(event) => setAge(Number(event.target.value))} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-muted">Location</label>
            <Input value={location} onChange={(event) => setLocation(event.target.value)} />
          </div>
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Pronouns</label>
          <Input value={pronouns} onChange={(event) => setPronouns(event.target.value)} />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Bio</label>
          <TextArea value={bio} onChange={(event) => setBio(event.target.value)} />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Looking for</label>
          <SegmentedControl value={lookingFor} onChange={setLookingFor} options={lookingForOptions} />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Interests</label>
          <div className="mt-3 flex flex-wrap gap-2">
            {tagList.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                active={tags.includes(tag)}
                onClick={() =>
                  setTags((prev) =>
                    prev.includes(tag)
                      ? prev.filter((item) => item !== tag)
                      : prev.length >= 12
                        ? prev
                        : [...prev, tag]
                  )
                }
              />
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-muted">Photos</div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {localPhotos.map((photo, index) => (
              <div key={index} className="h-24 overflow-hidden rounded-xl border border-white/10">
                <img src={photo} alt="Upload" className="h-full w-full object-cover" />
              </div>
            ))}
            <label className="flex h-24 cursor-pointer items-center justify-center rounded-xl border border-dashed border-white/20 text-xs text-muted">
              Upload
              <input type="file" className="hidden" onChange={handlePhotoUpload} />
            </label>
          </div>
          <p className="mt-3 text-xs text-muted">Photos are stored locally for this demo.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-muted">Privacy</div>
          <div className="mt-4 space-y-3 text-xs text-muted">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showOnlineStatus}
                onChange={(event) => setShowOnlineStatus(event.target.checked)}
              />
              Show online status
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showDistance}
                onChange={(event) => setShowDistance(event.target.checked)}
              />
              Show distance
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={messagePolicy === 'SAVED_ONLY'}
                onChange={(event) =>
                  setMessagePolicy(event.target.checked ? 'SAVED_ONLY' : 'EVERYONE')
                }
              />
              Allow messages from saved only
            </label>
          </div>
        </div>

        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save Profile'}
        </Button>
      </div>
    </div>
  );
}
