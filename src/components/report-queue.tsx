'use client';

import { useMemo, useState } from 'react';

import { Button } from '@/components/button';
import { Modal } from '@/components/modal';
import { Tabs } from '@/components/tabs';
import { TextArea } from '@/components/input';
import { useToast } from '@/components/toast';

const statusTabs = [
  { id: 'ALL', label: 'All' },
  { id: 'NEW', label: 'New' },
  { id: 'TRIAGED', label: 'Triaged' },
  { id: 'RESOLVED', label: 'Resolved' }
];

export function ReportQueue({ reports }: { reports: any[] }) {
  const { push } = useToast();
  const [activeStatus, setActiveStatus] = useState('ALL');
  const [actionOpen, setActionOpen] = useState(false);
  const [actionReason, setActionReason] = useState('');
  const [selected, setSelected] = useState<{ id: string; action: string } | null>(null);

  const filtered = useMemo(() => {
    if (activeStatus === 'ALL') return reports;
    return reports.filter((report) => report.status === activeStatus);
  }, [reports, activeStatus]);

  async function runAction() {
    if (!selected) return;
    const res = await fetch(`/api/admin/reports/${selected.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: selected.action, reason: actionReason })
    });

    if (res.ok) {
      push({ title: 'Action recorded', description: 'Audit log updated.' });
      setActionOpen(false);
      setActionReason('');
    } else {
      push({ title: 'Action failed', description: 'Please retry.', tone: 'warning' });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold">Report queue</div>
          <div className="text-xs text-muted">New reports are prioritized.</div>
        </div>
        <Tabs tabs={statusTabs} activeId={activeStatus} onChange={setActiveStatus} />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-widest text-muted">
            <tr>
              <th className="px-4 py-3">Reporter</th>
              <th className="px-4 py-3">Target</th>
              <th className="px-4 py-3">Reason</th>
              <th className="px-4 py-3">Notes</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((report) => (
              <tr key={report.id} className="border-b border-white/5">
                <td className="px-4 py-3 text-muted">{report.reporter.email}</td>
                <td className="px-4 py-3 text-muted">{report.targetUser.email}</td>
                <td className="px-4 py-3 text-muted">{report.reason}</td>
                <td className="px-4 py-3 text-muted">{report.notes}</td>
                <td className="px-4 py-3 text-muted">{report.status}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    {['WARN', 'SUSPEND', 'BAN', 'REQUEST_CHANGES', 'DISMISS'].map((action) => (
                      <Button
                        key={action}
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setSelected({ id: report.id, action });
                          setActionOpen(true);
                        }}
                      >
                        {action.replace('_', ' ')}
                      </Button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={actionOpen} onClose={() => setActionOpen(false)} title="Moderation action">
        <div className="space-y-4">
          <div className="text-sm font-semibold">Reason for action</div>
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
