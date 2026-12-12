import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  side?: 'right' | 'left';
  children: ReactNode;
  footer?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  side = 'right',
  children,
  footer,
}: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      if (open) onClose();
    };

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener('close', handleClose);
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [open, onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`sbb-dialog ${side === 'right' ? 'sbb-drawer-right' : 'sbb-drawer-left'}`}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {open && (
        <div className="flex h-full flex-col bg-[#FFFFFF] text-[#1C1917] shadow-[0_24px_60px_rgba(28,25,23,0.16)] border-l border-[#E4DDD3]">
          <div className="flex items-start justify-between gap-4 border-b border-[#E4DDD3] px-6 py-5">
            <div>
              <h2
                id={titleId}
                className="font-editorial text-[1.65rem] leading-tight tracking-[-0.015em] text-[#1C1917]"
              >
                {title}
              </h2>
              {subtitle && (
                <p className="mt-1 text-xs tracking-[0.04em] text-[#6B645C]">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              className="mt-0.5 inline-flex h-9 w-9 items-center justify-center text-[#1C1917] hover:text-[#8C6D32] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>

          {footer && (
            <div className="border-t border-[#E4DDD3] bg-[#FAF8F5] px-6 py-5">{footer}</div>
          )}
        </div>
      )}
    </dialog>
  );
}
