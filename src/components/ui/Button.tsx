import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'ghost' | 'bronze' | 'light';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  solid:
    'bg-[#1C1917] text-[#FAF8F5] border border-[#1C1917] hover:bg-[#322C28] hover:border-[#322C28]',
  outline:
    'bg-transparent text-[#1C1917] border border-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5]',
  bronze:
    'bg-[#8C6D32] text-[#FAF8F5] border border-[#8C6D32] hover:bg-[#745826] hover:border-[#745826]',
  light:
    'bg-[#FAF8F5] text-[#1C1917] border border-[#FAF8F5] hover:bg-[#F2EDE4] hover:border-[#F2EDE4]',
  ghost:
    'bg-transparent text-[#1C1917] border border-transparent hover:text-[#8C6D32] px-0',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-4 py-2.5 text-[11px] tracking-[0.14em]',
  md: 'px-6 py-3.5 text-[11.5px] tracking-[0.15em]',
  lg: 'px-8 py-4 text-[12px] tracking-[0.16em]',
};

export function Button({
  variant = 'solid',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center gap-2 uppercase font-medium rounded-[2px]',
        'transition-colors duration-300 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed',
        variantClasses[variant],
        variant === 'ghost' ? 'py-1.5 text-[11.5px] tracking-[0.15em]' : sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}
