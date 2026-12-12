import { Check, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  detail?: string;
}

interface ToastStackProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-3rem)] pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 border border-[#E4DDD3] bg-[#FFFFFF] px-4 py-3.5 shadow-[0_14px_34px_rgba(28,25,23,0.12)]"
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDF2EE] text-[#3D5A45]">
            <Check className="h-3 w-3" strokeWidth={1.75} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#1C1917]">
              {toast.text}
            </p>
            {toast.detail && (
              <p className="mt-0.5 text-xs text-[#6B645C] truncate">{toast.detail}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#6B645C] hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.25} />
          </button>
        </div>
      ))}
    </div>
  );
}
