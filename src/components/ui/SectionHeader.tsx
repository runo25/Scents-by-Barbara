import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className = '',
}: SectionHeaderProps) {
  if (align === 'center') {
    return (
      <div className={`mx-auto max-w-2xl text-center ${className}`}>
        <p className="eyebrow text-[#8C6D32]">{eyebrow}</p>
        <h2 className="mt-3 font-editorial text-[2rem] md:text-[2.65rem] leading-[1.12] text-[#1C1917]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-[0.9375rem] leading-[1.7] text-[#6B645C]">{description}</p>
        )}
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        <p className="eyebrow text-[#8C6D32]">{eyebrow}</p>
        <h2 className="mt-2.5 font-editorial text-[2rem] md:text-[2.65rem] leading-[1.12] text-[#1C1917]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#6B645C]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
