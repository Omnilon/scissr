'use client';

import { useMemo, useState } from 'react';

import { Input } from '@/components/input';

export function AuditLogTable({ logs }: { logs: any[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query) return logs;
    const lower = query.toLowerCase();
    return logs.filter((log) =>
      [log.action, log.targetType, log.actor?.email]
        .filter(Boolean)
        .some((value: string) => value.toLowerCase().includes(lower))
    );
  }, [logs, query]);

  return (
    <div className="space-y-4">
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Filter by actor, action, or target"
      />
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-widest text-muted">
            <tr>
              <th className="px-4 py-3">Actor</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Target</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((log) => (
              <tr key={log.id} className="border-b border-white/5">
                <td className="px-4 py-3 text-muted">{log.actor?.email ?? log.actorId}</td>
                <td className="px-4 py-3 text-muted">{log.action}</td>
                <td className="px-4 py-3 text-muted">{log.targetType}</td>
                <td className="px-4 py-3 text-muted">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
