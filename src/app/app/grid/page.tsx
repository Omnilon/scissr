import { ProfileGrid } from '@/components/profile-grid';
import { getProfiles } from '@/lib/queries';

export default async function GridPage() {
  const profiles = await getProfiles();

  return (
    <div className="flex h-full flex-col">
      <ProfileGrid profiles={profiles} />
    </div>
  );
}
