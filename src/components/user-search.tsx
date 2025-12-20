'use client';

import { useMemo, useState } from 'react';

import { Button } from '@/components/button';
import { Input, TextArea } from '@/components/input';
import { Modal } from '@/components/modal';
import { useToast } from '@/components/toast';

const statusActions = ['ACTIVE', 'WARNED', 'SUSPENDED', 'BANNED'] as const;

type ActionType =
  | 'SET_STATUS'
  | 'REDACT_BIO'
  | 'FORCE_RENAME'
  | 'REMOVE_PHOTO'
  | 'TOGGLE_2FA';

export function UserSearch({ users }: { users: any[] }) {
  const { push } = useToast();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<any | null>(users[0] ?? null);
  const [actionOpen, setActionOpen] = useState(false);
  const [action, setAction] = useState<ActionType | null>(null);
  const [actionValue, setActionValue] = useState('');
  const [actionReason, setActionReason] = useState('');

  const filtered = useMemo(() => {
    if (!query) return users;
    const lower = query.toLowerCase();
    return users.filter((user) =>
      [user.email, user.id, user.profile?.displayName]
        .filter(Boolean)
        .some((value: string) => value.toLowerCase().includes(lower))
    );
  }, [users, query]);

  async function runAction() {
    if (!selected || !action) return;
    const res = await fetch(`/api/admin/users/${selected.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, value: actionValue, reason: actionReason })
    });

    if (res.ok) {
      push({ title: 'Action saved', description: 'Audit log updated.' });
      setActionOpen(false);
      setActionReason('');
      setActionValue('');
    } else {
      push({ title: 'Action failed', description: 'Please retry.', tone: 'warning' });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-4">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by email, ID, or name"
        />
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase tracking-widest text-muted">
              <tr>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-white/5 hover:bg-white/5"
                  onClick={() => setSelected(user)}
                >
                  <td className="px-4 py-3 text-muted">{user.email}</td>
                  <td className="px-4 py-3 text-muted">{user.profile?.displayName ?? '—'}</td>
                  <td className="px-4 py-3 text-muted">{user.role}</td>
                  <td className="px-4 py-3 text-muted">{user.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <aside className="rounded-2xl border border-white/10 bg-white/5 p-4">
        {selected ? (
          <div className="space-y-4">
            <div>
              <div className="text-sm font-semibold">{selected.profile?.displayName ?? 'Unnamed'}</div>
              <div className="text-xs text-muted">{selected.email}</div>
              <div className="mt-1 text-xs text-muted">
                Last login:{' '}
                {selected.lastLoginAt
                  ? new Date(selected.lastLoginAt).toLocaleString()
                  : '—'}
              </div>
            </div>
            <div className="text-xs text-muted">Role: {selected.role}</div>
            <div className="text-xs text-muted">Status: {selected.status}</div>
            <div className="text-xs text-muted">2FA required: {selected.twoFactorRequired ? 'Yes' : 'No'}</div>
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-[0.2em] text-muted">Actions</div>
              <div className="flex flex-wrap gap-2">
                {statusActions.map((status) => (
                  <Button
                    key={status}
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setAction('SET_STATUS');
                      setActionValue(status);
                      setActionOpen(true);
                    }}
                  >
                    {status}
                  </Button>
                ))}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setAction('REDACT_BIO');
                    setActionOpen(true);
                  }}
                >
                  Redact bio
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setAction('FORCE_RENAME');
                    setActionOpen(true);
                  }}
                >
                  Force rename
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setAction('REMOVE_PHOTO');
                    setActionOpen(true);
                  }}
                >
                  Remove photo
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setAction('TOGGLE_2FA');
                    setActionOpen(true);
                  }}
                >
                  Toggle 2FA
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-xs text-muted">Select a user to view details.</div>
        )}
      </aside>

      <Modal open={actionOpen} onClose={() => setActionOpen(false)} title="Moderation action">
        <div className="space-y-4">
          <div className="text-sm font-semibold">Reason for action</div>
          {action === 'FORCE_RENAME' && (
            <Input
              placeholder="New display name"
              value={actionValue}
              onChange={(event) => setActionValue(event.target.value)}
            />
          )}
          <TextArea
            value={actionReason}
            onChange={(event) => setActionReason(event.target.value)}
            placeholder="Add context for the audit log..."
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setActionOpen(false)}>
              Cancel
            </Button>
            <Button onClick={runAction} disabled={actionReason.trim().length < 2}>
              Confirm action
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
