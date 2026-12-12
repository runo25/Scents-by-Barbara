import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'stone' | 'bronze' | 'sage' | 'dark';
  className?: string;
}

const toneStyles: Record<NonNullable<BadgeProps['tone']>, string> = {
  stone: 'bg-[#F2EDE4] text-[#6B645C] border border-[#E4DDD3]',
  bronze: 'bg-[#FAF8F5] text-[#8C6D32] border border-[#B5924C]/60',
  sage: 'bg-[#EDF2EE] text-[#3D5A45] border border-[#3D5A45]/25',
  dark: 'bg-[#1C1917] text-[#FAF8F5] border border-[#1C1917]',
};

export function Badge({ children, tone = 'stone', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] rounded-[2px] ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
