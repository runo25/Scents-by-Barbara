import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';

export interface AccordionItemData {
  id: string;
  label: string;
  defaultOpen?: boolean;
  meta?: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItemData[];
  ariaLabel?: string;
  className?: string;
}

export function Accordion({ items, ariaLabel, className = '' }: AccordionProps) {
  return (
    <div className={`sbb-accordion ${className}`} aria-label={ariaLabel}>
      {items.map((item) => (
        <details key={item.id} open={item.defaultOpen}>
          <summary className="group">
            <span className="flex items-baseline gap-3">
              <span className="eyebrow text-[#1C1917] group-hover:text-[#8C6D32] transition-colors">
                {item.label}
              </span>
              {item.meta && (
                <span className="text-xs text-[#6B645C] font-normal">{item.meta}</span>
              )}
            </span>
            <Plus
              className="sbb-acc-icon h-4 w-4 shrink-0 text-[#8C6D32]"
              strokeWidth={1.25}
              aria-hidden="true"
            />
          </summary>
          <div className="pb-6 text-[0.9375rem] leading-[1.7] text-[#6B645C]">
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}
