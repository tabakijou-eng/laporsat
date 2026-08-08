import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

type AlertVariant = 'success' | 'error' | 'info';

const variantStyles: Record<AlertVariant, { bg: string; icon: typeof Info; ring: string }> = {
  success: { bg: 'bg-emerald-50 text-emerald-800 ring-emerald-200', icon: CheckCircle2, ring: 'ring-emerald-200' },
  error: { bg: 'bg-rose-50 text-rose-800 ring-rose-200', icon: XCircle, ring: 'ring-rose-200' },
  info: { bg: 'bg-navy-50 text-navy-700 ring-navy-200', icon: Info, ring: 'ring-navy-200' },
};

export function Alert({
  variant = 'info',
  message,
  onClose,
}: {
  variant?: AlertVariant;
  message: string;
  onClose?: () => void;
}) {
  const v = variantStyles[variant];
  const Icon = v.icon;
  return (
    <div
      className={`flex items-start gap-3 rounded-lg px-4 py-3 ring-1 ${v.bg} ${v.ring} animate-fade-in`}
      role="alert"
    >
      <Icon className="mt-0.5 h-5 w-5 flex-shrink-0" />
      <p className="flex-1 text-sm font-medium leading-relaxed">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          className="rounded p-0.5 text-current/70 hover:bg-black/5"
          aria-label="Tutup notifikasi"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
