'use client';

import { useState } from 'react';

import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { useToast } from '@/components/toast';

export function CreditsPanel({
  transactions,
  users
}: {
  transactions: any[];
  users: any[];
}) {
  const { push } = useToast();
  const [userId, setUserId] = useState(users[0]?.id ?? '');
  const [amount, setAmount] = useState(10);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    const res = await fetch('/api/admin/credits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, amount, reason })
    });
    setLoading(false);

    if (res.ok) {
      push({ title: 'Credits issued', description: 'Ledger updated.' });
      setReason('');
    } else {
      push({ title: 'Credit failed', description: 'Please retry.', tone: 'warning' });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold">Issue credits</div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">User</label>
          <select
            className="mt-2 w-full rounded-xl border border-white/10 bg-surface px-3 py-2 text-sm"
            value={userId}
            onChange={(event) => setUserId(event.target.value)}
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.email}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Amount</label>
          <Input
            type="number"
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Reason</label>
          <Input value={reason} onChange={(event) => setReason(event.target.value)} />
        </div>
        <Button onClick={submit} disabled={loading || !reason}>
          {loading ? 'Issuing...' : 'Issue credit'}
        </Button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold">Ledger</div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase tracking-widest text-muted">
              <tr>
                <th className="px-3 py-2">User</th>
                <th className="px-3 py-2">Amount</th>
                <th className="px-3 py-2">Reason</th>
                <th className="px-3 py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} className="border-b border-white/5">
                  <td className="px-3 py-2 text-muted">{tx.user.email}</td>
                  <td className="px-3 py-2 text-muted">{tx.amount}</td>
                  <td className="px-3 py-2 text-muted">{tx.reason}</td>
                  <td className="px-3 py-2 text-muted">
                    {new Date(tx.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
