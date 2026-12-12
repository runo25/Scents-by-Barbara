import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  label?: string;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 10,
  onChange,
  label = 'Quantity',
}: QuantityStepperProps) {
  return (
    <div
      className="inline-flex items-center border border-[#E4DDD3] bg-[#FFFFFF] rounded-[2px]"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="flex h-9 w-9 items-center justify-center text-[#1C1917] hover:bg-[#F2EDE4] disabled:opacity-35 transition-colors cursor-pointer"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.25} />
      </button>
      <span className="min-w-[2.25rem] text-center text-xs font-medium tracking-[0.06em] text-[#1C1917]">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="flex h-9 w-9 items-center justify-center text-[#1C1917] hover:bg-[#F2EDE4] disabled:opacity-35 transition-colors cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.25} />
      </button>
    </div>
  );
}
