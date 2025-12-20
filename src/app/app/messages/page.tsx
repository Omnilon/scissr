import { MessagesClient } from '@/components/messages-client';
import { getConversations } from '@/lib/queries';
import { getServerAuthSession } from '@/lib/session';

export default async function MessagesPage() {
  const session = await getServerAuthSession();
  const conversations = session?.user?.id ? await getConversations(session.user.id) : [];

  return (
    <div className="h-full">
      <MessagesClient conversations={conversations} />
    </div>
  );
}
