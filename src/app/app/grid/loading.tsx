import { Skeleton } from '@/components/skeleton';

export default function GridLoading() {
  return (
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <Skeleton className="h-10 w-full" />
        <div className="mt-4 flex gap-2">
          <Skeleton className="h-8 w-28" />
          <Skeleton className="h-8 w-28" />
          <Skeleton className="h-8 w-28" />
        </div>
        <div className="mt-4 flex gap-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-6 w-20" />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, index) => (
          <Skeleton key={index} className="h-[320px] rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
