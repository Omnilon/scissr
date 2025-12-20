'use client';

import { useMemo, useState } from 'react';

import { Avatar } from '@/components/avatar';
import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { ReportModal } from '@/components/report-modal';
import { cn } from '@/lib/utils';

export function MessagesClient({ conversations }: { conversations: any[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(conversations[0]?.id ?? null);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [localMessages, setLocalMessages] = useState<Record<string, any[]>>({});
  const [reportOpen, setReportOpen] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const selectedConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === selectedId),
    [conversations, selectedId]
  );

  const messages = useMemo(() => {
    if (!selectedConversation) return [];
    return localMessages[selectedConversation.id] ?? selectedConversation.messages ?? [];
  }, [localMessages, selectedConversation]);

  const otherParticipant = selectedConversation?.members.find((member: any) => member.user.profile)?.user;

  function sendMessage() {
    if (!selectedConversation || !draft.trim()) return;
    const next = {
      id: `local-${Date.now()}`,
      senderId: 'me',
      body: draft,
      createdAt: new Date().toISOString()
    };
    setLocalMessages((prev) => ({
      ...prev,
      [selectedConversation.id]: [...(prev[selectedConversation.id] ?? messages), next]
    }));
    setDraft('');
    setTyping(true);
    setTimeout(() => setTyping(false), 1400);
  }

  return (
    <div className="grid h-full grid-cols-[300px_1fr] gap-6">
      <aside className="h-full rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-xs uppercase tracking-[0.2em] text-muted">Messages</div>
        <div className="mt-4 flex flex-col gap-2">
          {conversations.map((conversation) => {
            const other = conversation.members.find((member: any) => member.user.profile)?.user;
            const latest = conversation.messages?.[conversation.messages.length - 1];
            return (
              <button
                key={conversation.id}
                type="button"
                onClick={() => setSelectedId(conversation.id)}
                className={cn(
                  'flex items-center gap-3 rounded-xl border border-transparent p-2 text-left transition',
                  selectedId === conversation.id
                    ? 'border-accent/50 bg-accent/10'
                    : 'hover:border-white/10 hover:bg-white/5'
                )}
              >
                <Avatar
                  src={other?.profile?.photos?.[0]?.url ?? '/avatars/grad-3.svg'}
                  alt={other?.profile?.displayName ?? 'Profile'}
                  size={40}
                />
                <div className="min-w-0">
                  <div className="text-sm text-text">{other?.profile?.displayName ?? 'Unknown'}</div>
                  <div className="truncate text-xs text-muted">
                    {latest?.body ?? 'Say hello to start a chat.'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <section className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-3">
              <Badge label="SECURE CHAT" variant="accent" />
              <span className="text-sm text-text">{selectedConversation ? 'Conversation' : 'No chat selected'}</span>
            </div>
            <div className="flex gap-2 text-xs text-muted">
              <Button size="sm" variant="ghost" onClick={() => setBlocked((prev) => !prev)}>
                {blocked ? 'Unblock' : 'Block'}
              </Button>
              <Button size="sm" variant="ghost">Mute</Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setReportOpen(true)}
                disabled={!otherParticipant}
              >
                Report
              </Button>
            </div>
          </div>
        <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
          {messages.map((message: any) => (
            <div
              key={message.id}
              className={cn(
                'max-w-[70%] rounded-2xl px-4 py-2 text-sm',
                message.senderId === 'me'
                  ? 'ml-auto bg-accent/20 text-text'
                  : 'bg-white/10 text-text'
              )}
            >
              <div>{message.body}</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">Delivered</div>
            </div>
          ))}
          {typing && (
            <div className="text-xs text-muted">Typing…</div>
          )}
        </div>
        <div className="border-t border-white/10 px-4 py-3">
          <div className="flex items-center gap-3">
            <Button size="sm" variant="ghost" disabled>
              Attach
            </Button>
            <Input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Write a message"
              onKeyDown={(event) => {
                if (event.key === 'Enter') sendMessage();
              }}
              disabled={blocked}
            />
            <Button onClick={sendMessage} disabled={blocked}>
              Send
            </Button>
          </div>
          {blocked && <div className="mt-2 text-xs text-muted">Chat blocked. Unblock to send.</div>}
          <div className="mt-2 text-xs text-muted">Reactions: ❤️ ✨ 👍</div>
        </div>
      </section>
      <ReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        targetUserId={otherParticipant?.id}
      />
    </div>
  );
}
