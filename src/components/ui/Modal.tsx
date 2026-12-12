import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  hideHeader?: boolean;
  children: ReactNode;
}

export function Modal({ open, onClose, title, hideHeader = false, children }: ModalProps) {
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
      aria-labelledby={hideHeader ? undefined : titleId}
      aria-label={hideHeader ? title : undefined}
      className="sbb-dialog sbb-modal-center"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {open && (
        <div className="flex max-h-[calc(100dvh-3rem)] flex-col bg-[#FFFFFF] border border-[#E4DDD3] shadow-[0_24px_60px_rgba(28,25,23,0.18)]">
          {!hideHeader && (
            <div className="flex items-center justify-between border-b border-[#E4DDD3] px-6 py-4">
              <h2 id={titleId} className="font-editorial text-2xl text-[#1C1917]">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="inline-flex h-9 w-9 items-center justify-center text-[#1C1917] hover:text-[#8C6D32] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>
          )}
          <div className="overflow-y-auto">{children}</div>
        </div>
      )}
    </dialog>
  );
}
