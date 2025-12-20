'use client';

import { useState } from 'react';

import { Button } from '@/components/button';
import { Modal } from '@/components/modal';
import { TextArea, Input } from '@/components/input';
import { reportReasons } from '@/lib/constants';
import { useToast } from '@/components/toast';

export function ReportModal({
  open,
  onClose,
  targetUserId,
  targetMessageId
}: {
  open: boolean;
  onClose: () => void;
  targetUserId?: string;
  targetMessageId?: string;
}) {
  const { push } = useToast();
  const [reason, setReason] = useState(reportReasons[0]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!targetUserId || notes.trim().length < 2) {
      push({ title: 'Add more detail', description: 'Please include a short note.', tone: 'warning' });
      return;
    }
    setLoading(true);
    const res = await fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason, notes, targetUserId, targetMessageId })
    });
    setLoading(false);

    if (res.ok) {
      push({ title: 'Report submitted', description: 'Our team will review it soon.' });
      onClose();
    } else {
      push({ title: 'Report failed', description: 'Please try again.', tone: 'warning' });
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Report">
      <div className="space-y-4">
        <div className="text-sm font-semibold">Report this profile</div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Reason</label>
          <select
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className="rounded-xl border border-white/10 bg-surface px-4 py-2 text-sm"
          >
            {reportReasons.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Notes</label>
          <TextArea value={notes} onChange={(event) => setNotes(event.target.value)} />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.2em] text-muted">Evidence (optional)</label>
          <Input type="file" disabled />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={submit} disabled={loading || notes.trim().length < 2}>
            {loading ? 'Submitting...' : 'Submit report'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
