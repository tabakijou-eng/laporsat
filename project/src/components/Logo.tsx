import { ShieldCheck } from 'lucide-react';

export function Logo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <div className="flex items-center justify-center rounded-lg bg-merah text-white shadow-sm ring-2 ring-kuning">
      <ShieldCheck className={`${className} p-1.5`} strokeWidth={2.2} />
    </div>
  );
}
