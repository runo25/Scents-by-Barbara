import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { FRAGRANCES } from '../data/fragrances';
import type { Fragrance, FragranceCategory, ScentFamily } from '../types';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

interface QuizAnswers {
  occasion: 'daily' | 'evening' | 'coastal' | 'all-day' | null;
  atmosphere: ScentFamily | null;
  intensity: 'airy' | 'balanced' | 'enveloping' | null;
  profile: FragranceCategory | 'any' | null;
}

const STEPS = [
  {
    key: 'occasion' as const,
    eyebrow: 'Step 01 of 04 · Setting',
    question: 'When do you imagine reaching for this bottle most?',
    options: [
      {
        value: 'daily' as const,
        title: 'Crisp Mornings & Studio Days',
        detail: 'Poised, luminous accords that wear effortlessly from morning light through dusk.',
      },
      {
        value: 'evening' as const,
        title: 'Candlelit Evenings & Gatherings',
        detail: 'Resinous, textured compositions with rich warmth and memorable depth.',
      },
      {
        value: 'coastal' as const,
        title: 'Open Air & Sunlit Escapes',
        detail: 'Mineral breezes, crushed green leaves, and refreshing Mediterranean clarity.',
      },
      {
        value: 'all-day' as const,
        title: 'One Effortless Year-Round Signature',
        detail: 'Balanced architecture designed to become unmistakably yours in every season.',
      },
    ],
  },
  {
    key: 'atmosphere' as const,
    eyebrow: 'Step 02 of 04 · Olfactory Atmosphere',
    question: 'Which raw botanical world draws you in first?',
    options: [
      {
        value: 'woody' as const,
        title: 'Dry Woods, Cedar & Sandalwood',
        detail: 'Architectural stillness—Atlas cedar, Mysore sandalwood, vetiver, and papyrus.',
      },
      {
        value: 'floral' as const,
        title: 'Velvet Rose, Jasmine & White Tea',
        detail: 'Tactile florals stripped of sugary cliché—dewy, silk-textured, and serene.',
      },
      {
        value: 'amber-spice' as const,
        title: 'Spiced Tonka, Saffron & Leather',
        detail: 'Nocturnal warmth—roasted coffee, Siamese benzoin, cardamom, and amber.',
      },
      {
        value: 'fresh-citrus' as const,
        title: 'Bergamot, Sea Salt & Orchard Pear',
        detail: 'Sun-drenched vitality—cold-pressed citrus zest, neroli, and coastal stone.',
      },
      {
        value: 'gourmand' as const,
        title: 'Cured Vanilla Pod & Cashmere Musk',
        detail: 'Refined second-skin intimacy—Madagascar vanilla, Florentine iris, and warm musk.',
      },
    ],
  },
  {
    key: 'intensity' as const,
    eyebrow: 'Step 03 of 04 · Presence & Sillage',
    question: 'How close to the skin should your fragrance linger?',
    options: [
      {
        value: 'airy' as const,
        title: 'Airy & Whisper-Light',
        detail: 'A translucent personal veil—fresh, close-wearing, and effortlessly subtle.',
      },
      {
        value: 'balanced' as const,
        title: 'Tailored & Poised',
        detail: 'Clear presence within an arm’s length with reliable 8–10 hour elegance.',
      },
      {
        value: 'enveloping' as const,
        title: 'Radiant & Unforgettable',
        detail: 'Extrait-level richness that perfumes cashmere scarves well into the next morning.',
      },
    ],
  },
  {
    key: 'profile' as const,
    eyebrow: 'Step 04 of 04 · Wardrobe Expression',
    question: 'Which expression feels closest to your personal wardrobe?',
    options: [
      {
        value: 'perfumes' as const,
        title: 'Signature Perfumes',
        detail: 'Luminous florals, architectural vanilla, and velvet oud extraits.',
      },
      {
        value: 'colognes' as const,
        title: 'Artisan Colognes',
        detail: 'Tailored woods, crisp marine minerals, and dark spiced orientals.',
      },
      {
        value: 'unisex' as const,
        title: 'Genderless Minimalist Extraits',
        detail: 'Sculptural woody-green and botanical compositions shared effortlessly.',
      },
      {
        value: 'any' as const,
        title: 'No Boundaries — Pure Scent Instinct',
        detail: 'Show me the strongest olfactory match across the entire atelier.',
      },
    ],
  },
];

function scoreFragrance(f: Fragrance, answers: QuizAnswers): number {
  if (f.category === 'discovery-sets') return -100;
  let score = 0;

  if (answers.atmosphere) {
    if (f.scentFamily === answers.atmosphere) score += 45;
    else if (f.secondaryFamilies.includes(answers.atmosphere)) score += 24;
  }

  if (answers.intensity === 'airy') {
    score += f.sillageLevel <= 3 ? 25 : 5;
  } else if (answers.intensity === 'balanced') {
    score += f.sillageLevel === 3 || f.sillageLevel === 4 ? 25 : 10;
  } else if (answers.intensity === 'enveloping') {
    score += f.sillageLevel >= 4 ? 28 : 4;
  }

  if (answers.occasion === 'evening') {
    if (f.seasons.includes('Evening') || f.timeOfDay.toLowerCase().includes('evening')) score += 22;
  } else if (answers.occasion === 'coastal') {
    if (f.scentFamily === 'fresh-citrus' || f.slug === 'santal-and-fig-leaf') score += 24;
  } else if (answers.occasion === 'daily') {
    if (f.sillageLevel <= 4 && (f.seasons.includes('Spring') || f.seasons.includes('All Seasons')))
      score += 20;
  } else if (answers.occasion === 'all-day') {
    if (f.seasons.includes('All Seasons') || f.longevityLevel >= 4) score += 20;
  }

  if (answers.profile && answers.profile !== 'any') {
    if (f.category === answers.profile) score += 22;
    else if (f.category === 'unisex') score += 10;
  }

  return score;
}

export function ScentFinderPage() {
  const { addToBag } = useStore();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    occasion: null,
    atmosphere: null,
    intensity: null,
    profile: null,
  });
  const [completed, setCompleted] = useState(false);

  const currentStep = STEPS[stepIndex];
  const currentValue = answers[currentStep.key];

  const recommendations = useMemo(() => {
    const candidates = FRAGRANCES.filter((f) => f.category !== 'discovery-sets');
    return [...candidates].sort(
      (a, b) => scoreFragrance(b, answers) - scoreFragrance(a, answers)
    );
  }, [answers]);

  const primaryMatch = recommendations[0];
  const secondaryMatches = recommendations.slice(1, 3);

  const handleSelect = (val: never) => {
    setAnswers((prev) => ({ ...prev, [currentStep.key]: val }));
  };

  const handleNext = () => {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      setCompleted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestart = () => {
    setAnswers({ occasion: null, atmosphere: null, intensity: null, profile: null });
    setStepIndex(0);
    setCompleted(false);
  };

  return (
    <div className="mx-auto max-w-[1160px] px-5 py-14 md:px-8 lg:py-20">
      {!completed ? (
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center">
            <p className="eyebrow text-[#8C6D32]">Personal Olfactory Consultation</p>
            <h1 className="mt-3 font-editorial text-[2.5rem] md:text-[3.5rem] leading-[1.08] text-[#1C1917]">
              The Scent <em className="italic">Finder</em>
            </h1>
            <p className="mt-3 text-sm text-[#6B645C]">
              Four brief questions to pair your sensibilities with Barbara’s small-batch creations.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mt-10 grid grid-cols-4 gap-2">
            {STEPS.map((s, idx) => (
              <div
                key={s.key}
                className={`h-[2px] transition-colors ${
                  idx <= stepIndex ? 'bg-[#8C6D32]' : 'bg-[#E4DDD3]'
                }`}
              />
            ))}
          </div>

          {/* Question Card */}
          <div className="mt-10 border border-[#E4DDD3] bg-[#FFFFFF] p-7 md:p-11">
            <p className="eyebrow text-[#8C6D32]">{currentStep.eyebrow}</p>
            <h2 className="mt-2.5 font-editorial text-3xl md:text-4xl leading-snug text-[#1C1917]">
              {currentStep.question}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {currentStep.options.map((opt) => {
                const selected = currentValue === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelect(opt.value as never)}
                    className={`border p-5 text-left rounded-[2px] transition-all cursor-pointer ${
                      selected
                        ? 'border-[#1C1917] bg-[#FAF8F5] ring-1 ring-[#1C1917]'
                        : 'border-[#E4DDD3] bg-[#FFFFFF] hover:border-[#8C6D32]'
                    }`}
                  >
                    <p className="font-editorial text-xl text-[#1C1917]">{opt.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6B645C]">
                      {opt.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-9 flex items-center justify-between border-t border-[#E4DDD3] pt-6">
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                disabled={stepIndex === 0}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#6B645C] hover:text-[#1C1917] disabled:opacity-35 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
                Previous
              </button>
              <Button onClick={handleNext} disabled={!currentValue}>
                {stepIndex === STEPS.length - 1 ? 'Reveal My Signature' : 'Next Question'}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          {/* Consultation Results */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E4DDD3] pb-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow inline-flex items-center gap-1.5 text-[#8C6D32]">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.25} />
                Your Atelier Prescription
              </p>
              <h1 className="mt-2 font-editorial text-4xl md:text-5xl text-[#1C1917]">
                Curated for <em className="italic">Your Skin</em>
              </h1>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#8C6D32] hover:text-[#1C1917] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.25} />
              Retake Consultation
            </button>
          </div>

          {/* Primary Match */}
          {primaryMatch && (
            <div className="mt-10 grid grid-cols-1 gap-8 border border-[#E4DDD3] bg-[#FFFFFF] p-6 md:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="aspect-[3/4] overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]">
                  <img
                    src={primaryMatch.image}
                    alt={primaryMatch.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7">
                <Badge tone="bronze">Primary Signature Match</Badge>
                <h2 className="mt-4 font-editorial text-4xl md:text-5xl text-[#1C1917]">
                  {primaryMatch.name}
                </h2>
                <p className="mt-1 font-editorial text-xl italic text-[#6B645C]">
                  {primaryMatch.subtitle}
                </p>
                <p className="mt-5 text-[0.95rem] leading-[1.75] text-[#6B645C]">
                  {primaryMatch.editorialStory}
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#E4DDD3] py-4 text-xs">
                  <div>
                    <p className="eyebrow text-[#8C6D32]">Top</p>
                    <p className="mt-1 text-[#1C1917]">{primaryMatch.pyramid.top.join(', ')}</p>
                  </div>
                  <div>
                    <p className="eyebrow text-[#8C6D32]">Heart</p>
                    <p className="mt-1 text-[#1C1917]">
                      {primaryMatch.pyramid.heart.join(', ')}
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow text-[#8C6D32]">Base</p>
                    <p className="mt-1 text-[#1C1917]">{primaryMatch.pyramid.base.join(', ')}</p>
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    onClick={() => {
                      const def =
                        primaryMatch.sizes.find((s) => s.id === '50ml') ?? primaryMatch.sizes[0];
                      void addToBag({
                        slug: primaryMatch.slug,
                        sizeId: def.id,
                        quantity: 1,
                        openDrawer: true,
                      });
                    }}
                  >
                    Add 50ml to Bag — $
                    {(primaryMatch.sizes.find((s) => s.id === '50ml') ?? primaryMatch.sizes[0]).price}
                  </Button>
                  <Link to={`/product/${primaryMatch.slug}`}>
                    <Button variant="outline" size="lg">
                      Explore Full Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Complementary Pairings */}
          <div className="mt-14">
            <p className="eyebrow text-[#8C6D32]">Complementary Wardrobe Pairings</p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryMatches.map((item) => {
                const def = item.sizes.find((s) => s.id === '50ml') ?? item.sizes[0];
                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 border border-[#E4DDD3] bg-[#FFFFFF] p-6 sm:flex-row"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      className="h-44 w-32 shrink-0 overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="eyebrow text-[#8C6D32]">{item.concentration}</p>
                        <h3 className="mt-1 font-editorial text-2xl text-[#1C1917]">
                          <Link
                            to={`/product/${item.slug}`}
                            className="hover:text-[#8C6D32]"
                          >
                            {item.name}
                          </Link>
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#6B645C]">
                          {item.shortDescription}
                        </p>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <Button
                          size="sm"
                          onClick={() =>
                            void addToBag({
                              slug: item.slug,
                              sizeId: def.id,
                              quantity: 1,
                              openDrawer: true,
                            })
                          }
                        >
                          Add {def.label} · ${def.price}
                        </Button>
                        <Link
                          to={`/product/${item.slug}`}
                          className="text-xs uppercase tracking-[0.14em] text-[#8C6D32] hover:text-[#1C1917]"
                        >
                          View Notes
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
