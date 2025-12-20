import { ProfileEditor } from '@/components/profile-editor';
import { getProfileByUserId } from '@/lib/queries';
import { getServerAuthSession } from '@/lib/session';

export default async function ProfilePage() {
  const session = await getServerAuthSession();
  const profile = session?.user?.id ? await getProfileByUserId(session.user.id) : null;

  if (!profile) {
    return <div className="text-sm text-muted">No profile found.</div>;
  }

  return <ProfileEditor profile={profile} />;
}
