import type { Fragrance } from '../../types';

interface FragrancePyramidProps {
  fragrance: Fragrance;
  compact?: boolean;
}

export function FragrancePyramid({ fragrance, compact = false }: FragrancePyramidProps) {
  const tiers = [
    {
      label: 'Top Notes',
      phase: 'First Impression · 0–20 Min',
      notes: fragrance.pyramid.top,
      widthClass: 'w-2/5',
      barColor: 'bg-[#B5924C]',
    },
    {
      label: 'Heart Notes',
      phase: 'The Core Accord · 1–4 Hrs',
      notes: fragrance.pyramid.heart,
      widthClass: 'w-3/4',
      barColor: 'bg-[#8C6D32]',
    },
    {
      label: 'Base Notes',
      phase: 'Lingering Drydown · 4–12+ Hrs',
      notes: fragrance.pyramid.base,
      widthClass: 'w-full',
      barColor: 'bg-[#1C1917]',
    },
  ];

  return (
    <div className={compact ? 'space-y-4' : 'space-y-6'}>
      <div className="divide-y divide-[#E4DDD3] border-y border-[#E4DDD3]">
        {tiers.map((tier) => (
          <div key={tier.label} className={compact ? 'py-3' : 'py-4'}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="eyebrow text-[#1C1917]">{tier.label}</span>
              <span className="text-[11px] tracking-[0.04em] text-[#6B645C]">{tier.phase}</span>
            </div>
            <p
              className={`mt-1.5 font-editorial text-[#1C1917] ${
                compact ? 'text-lg' : 'text-[1.35rem]'
              }`}
            >
              {tier.notes.join(' · ')}
            </p>
            <div className="mt-2.5 h-[2px] w-full bg-[#E4DDD3]">
              <div className={`h-full ${tier.widthClass} ${tier.barColor}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PresenceScale
          label="Sillage"
          descriptor={fragrance.sillageLabel}
          level={fragrance.sillageLevel}
        />
        <PresenceScale
          label="Longevity"
          descriptor={fragrance.longevityLabel}
          level={fragrance.longevityLevel}
        />
      </div>
    </div>
  );
}

interface PresenceScaleProps {
  label: string;
  descriptor: string;
  level: 1 | 2 | 3 | 4 | 5;
}

export function PresenceScale({ label, descriptor, level }: PresenceScaleProps) {
  return (
    <div className="border border-[#E4DDD3] bg-[#FAF8F5] px-4 py-3.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="eyebrow text-[#8C6D32]">{label}</span>
        <span className="text-xs text-[#6B645C]">{descriptor}</span>
      </div>
      <div
        className="mt-3 grid grid-cols-5 gap-1.5"
        role="img"
        aria-label={`${label}: ${level} out of 5 — ${descriptor}`}
      >
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className={`h-[2px] ${step <= level ? 'bg-[#8C6D32]' : 'bg-[#E4DDD3]'}`}
          />
        ))}
      </div>
    </div>
  );
}
