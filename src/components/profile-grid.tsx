'use client';

import { useMemo, useState } from 'react';
import { FixedSizeGrid as Grid } from 'react-window';
import { useRouter } from 'next/navigation';

import { ProfileCard } from '@/components/profile-card';
import { ProfileDetail } from '@/components/profile-detail';
import { Chip } from '@/components/chip';
import { Input } from '@/components/input';
import { SegmentedControl } from '@/components/segmented-control';
import { useToast } from '@/components/toast';
import { tagList } from '@/lib/constants';
import { useDebouncedValue, useElementSize } from '@/lib/hooks';

const CARD_HEIGHT = 360;
const MIN_CARD_WIDTH = 260;

const lookingForOptions = [
  { value: 'ALL', label: 'All' },
  { value: 'FRIENDSHIP', label: 'Friendship' },
  { value: 'DATING', label: 'Dating' },
  { value: 'NETWORKING', label: 'Networking' },
  { value: 'OPEN', label: 'Open' }
];

function stableDistance(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash + id.charCodeAt(i) * (i + 1)) % 90;
  }
  return 5 + (hash % 55);
}

export function ProfileGrid({ profiles }: { profiles: any[] }) {
  const router = useRouter();
  const { push } = useToast();
  const { ref, size } = useElementSize<HTMLDivElement>();
  const [search, setSearch] = useState('');
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [lookingFor, setLookingFor] = useState('ALL');
  const [ageMin, setAgeMin] = useState(18);
  const [ageMax, setAgeMax] = useState(45);
  const [distance, setDistance] = useState(60);
  const [tags, setTags] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);

  const debouncedSearch = useDebouncedValue(search, 250);
  const debouncedDistance = useDebouncedValue(distance, 150);

  const filtered = useMemo(() => {
    return profiles.filter((profile) => {
      if (hiddenIds.includes(profile.id)) return false;
      const matchesSearch = debouncedSearch
        ? profile.displayName.toLowerCase().includes(debouncedSearch.toLowerCase())
        : true;
      const matchesOnline = onlineOnly ? profile.onlineStatus === 'ONLINE' : true;
      const matchesPhoto = hasPhoto ? profile.photos.length > 0 : true;
      const matchesVerified = verifiedOnly ? profile.verified : true;
      const matchesLookingFor =
        lookingFor === 'ALL' ? true : profile.lookingFor === lookingFor;
      const matchesAge = profile.age >= ageMin && profile.age <= ageMax;
      const matchesDistance = stableDistance(profile.id) <= debouncedDistance;
      const profileTags = profile.tags.map((tag: any) => tag.tag.name);
      const matchesTags = tags.length ? tags.every((tag) => profileTags.includes(tag)) : true;

      return (
        matchesSearch &&
        matchesOnline &&
        matchesPhoto &&
        matchesVerified &&
        matchesLookingFor &&
        matchesAge &&
        matchesDistance &&
        matchesTags
      );
    });
  }, [
    profiles,
    debouncedSearch,
    onlineOnly,
    hasPhoto,
    verifiedOnly,
    lookingFor,
    ageMin,
    ageMax,
    debouncedDistance,
    tags
  ]);

  const selectedProfile = useMemo(
    () => profiles.find((profile) => profile.id === selectedId) ?? null,
    [profiles, selectedId]
  );

  const columnCount = Math.max(1, Math.floor(size.width / MIN_CARD_WIDTH));
  const columnWidth = size.width ? Math.floor(size.width / columnCount) : MIN_CARD_WIDTH;
  const rowCount = Math.ceil(filtered.length / columnCount);

  return (
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="min-w-[200px] flex-1">
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search profiles"
            />
          </div>
          <SegmentedControl
            value={lookingFor}
            onChange={setLookingFor}
            options={lookingForOptions}
          />
          <div className="flex items-center gap-2 text-xs text-muted">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={onlineOnly}
                onChange={(event) => setOnlineOnly(event.target.checked)}
              />
              Online
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(event) => setVerifiedOnly(event.target.checked)}
              />
              Verified
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={hasPhoto}
                onChange={(event) => setHasPhoto(event.target.checked)}
              />
              Has photo
            </label>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
          <label className="flex items-center gap-2">
            Age
            <Input
              type="number"
              min={18}
              max={60}
              value={ageMin}
              onChange={(event) => setAgeMin(Number(event.target.value))}
              className="w-20"
            />
            <span>to</span>
            <Input
              type="number"
              min={18}
              max={60}
              value={ageMax}
              onChange={(event) => setAgeMax(Number(event.target.value))}
              className="w-20"
            />
          </label>
          <label className="flex items-center gap-2">
            Distance
            <input
              type="range"
              min={5}
              max={60}
              value={distance}
              onChange={(event) => setDistance(Number(event.target.value))}
            />
            <span>{distance}km</span>
          </label>
          <span className="ml-auto text-xs text-muted">{filtered.length} profiles</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tagList.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              active={tags.includes(tag)}
              onClick={() =>
                setTags((prev) =>
                  prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
                )
              }
            />
          ))}
        </div>
      </div>

      <div ref={ref} className="flex-1 min-h-0">
        {size.height > 0 && (
          <Grid
            columnCount={columnCount}
            columnWidth={columnWidth}
            height={size.height}
            rowCount={rowCount}
            rowHeight={CARD_HEIGHT}
            width={size.width}
          >
            {({ columnIndex, rowIndex, style }) => {
              const index = rowIndex * columnCount + columnIndex;
              const profile = filtered[index];
              if (!profile) return null;

              return (
                <div style={{ ...style, padding: 12 }}>
                  <ProfileCard
                    profile={profile}
                    onOpen={setSelectedId}
                    onMessage={() => router.push('/app/messages')}
                    onHide={(id) => {
                      setHiddenIds((prev) => [...prev, id]);
                      push({ title: 'Profile hidden', description: 'We removed it from your grid.' });
                    }}
                    onSave={() => push({ title: 'Saved', description: 'Profile saved to your list.' })}
                  />
                </div>
              );
            }}
          </Grid>
        )}
      </div>

      <ProfileDetail
        profile={selectedProfile}
        open={Boolean(selectedId)}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
