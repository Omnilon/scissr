import { cn } from '@/lib/utils';

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  className
}: {
  columns: { key: keyof T | string; label: string; render?: (row: T) => React.ReactNode }[];
  rows: T[];
  className?: string;
}) {
  return (
    <div className={cn('overflow-x-auto rounded-2xl border border-white/10 bg-surface/70', className)}>
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-widest text-muted">
          <tr>
            {columns.map((column) => (
              <th key={column.label} className="px-4 py-3 font-medium">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-white/5 last:border-none">
              {columns.map((column) => (
                <td key={`${row.id}-${String(column.key)}`} className="px-4 py-3 text-muted">
                  {column.render ? column.render(row) : (row as any)[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
