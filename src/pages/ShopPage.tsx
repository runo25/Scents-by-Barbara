import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { catalogService, type CatalogQuery } from '../services/catalogService';
import type {
  ConcentrationType,
  Fragrance,
  FragranceCategory,
  ScentFamily,
} from '../types';
import { ProductCard } from '../components/shop/ProductCard';

const CATEGORY_TABS: Array<{ id: FragranceCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Creations' },
  { id: 'perfumes', label: 'Perfumes' },
  { id: 'colognes', label: 'Colognes' },
  { id: 'unisex', label: 'Unisex Extraits' },
  { id: 'discovery-sets', label: 'Discovery Sets' },
];

const FAMILY_OPTIONS: Array<{ id: ScentFamily | 'all'; label: string }> = [
  { id: 'all', label: 'All Families' },
  { id: 'woody', label: 'Woody' },
  { id: 'floral', label: 'Floral' },
  { id: 'amber-spice', label: 'Amber & Spice' },
  { id: 'fresh-citrus', label: 'Fresh & Citrus' },
  { id: 'gourmand', label: 'Gourmand' },
];

const CONCENTRATION_OPTIONS: Array<{ id: ConcentrationType | 'all'; label: string }> = [
  { id: 'all', label: 'All Concentrations' },
  { id: 'Extrait de Parfum', label: 'Extrait de Parfum' },
  { id: 'Eau de Parfum', label: 'Eau de Parfum' },
  { id: 'Cologne Intense', label: 'Cologne Intense' },
  { id: 'Cologne', label: 'Cologne' },
  { id: 'Eau de Toilette', label: 'Eau de Toilette' },
  { id: 'Discovery Coffret', label: 'Discovery Coffret' },
];

const SORT_OPTIONS: Array<{ id: NonNullable<CatalogQuery['sort']>; label: string }> = [
  { id: 'featured', label: 'Curated Order' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'intensity', label: 'Highest Sillage & Longevity' },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [fragrances, setFragrances] = useState<Fragrance[]>([]);

  const category = (searchParams.get('category') as FragranceCategory | 'all') || 'all';
  const family = (searchParams.get('family') as ScentFamily | 'all') || 'all';
  const concentration =
    (searchParams.get('concentration') as ConcentrationType | 'all') || 'all';
  const sort = (searchParams.get('sort') as NonNullable<CatalogQuery['sort']>) || 'featured';
  const q = searchParams.get('q') || '';

  useEffect(() => {
    void catalogService
      .listFragrances({ category, family, concentration, sort, search: q })
      .then(setFragrances);
  }, [category, family, concentration, sort, q]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || (key === 'sort' && value === 'featured')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAll = () => setSearchParams({}, { replace: true });

  const hasActiveFilters =
    category !== 'all' || family !== 'all' || concentration !== 'all' || Boolean(q);

  const pageHeading =
    CATEGORY_TABS.find((t) => t.id === category)?.label ?? 'The Collection';

  return (
    <div className="mx-auto max-w-[1360px] px-5 py-12 md:px-8 lg:px-12 lg:py-16">
      {/* Header */}
      <div className="border-b border-[#E4DDD3] pb-10">
        <p className="eyebrow text-[#8C6D32]">Scents by Barbara · Fine Fragrance Collection</p>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-editorial text-[2.5rem] md:text-[3.5rem] leading-[1.06] text-[#1C1917]">
            {pageHeading}
          </h1>
          <p className="max-w-md text-sm leading-[1.7] text-[#6B645C]">
            Small-batch compositions macerated in glass and hand-poured to order. Complimentary
            bottle engraving available on every full-size flacon.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => updateParam('category', tab.id)}
                className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.15em] rounded-[2px] border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                    : 'border-[#E4DDD3] bg-[#FFFFFF] text-[#1C1917] hover:border-[#8C6D32]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="flex flex-col gap-4 border-b border-[#E4DDD3] py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 eyebrow text-[#6B645C] mr-1">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#8C6D32]" strokeWidth={1.25} />
            Refine
          </span>

          <label className="sr-only" htmlFor="filter-family">
            Filter by Scent Family
          </label>
          <select
            id="filter-family"
            value={family}
            onChange={(e) => updateParam('family', e.target.value)}
            className="border border-[#E4DDD3] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#1C1917] rounded-[2px] focus:border-[#1C1917]"
          >
            {FAMILY_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="filter-concentration">
            Filter by Concentration
          </label>
          <select
            id="filter-concentration"
            value={concentration}
            onChange={(e) => updateParam('concentration', e.target.value)}
            className="border border-[#E4DDD3] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#1C1917] rounded-[2px] focus:border-[#1C1917]"
          >
            {CONCENTRATION_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs text-[#8C6D32] hover:text-[#1C1917] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.25} />
              Clear filters
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 lg:justify-end">
          <span className="text-xs text-[#6B645C]">
            {fragrances.length}{' '}
            {fragrances.length === 1 ? 'composition' : 'compositions'}
          </span>
          <div className="flex items-center gap-2">
            <label htmlFor="sort-catalog" className="eyebrow text-[#6B645C]">
              Sort
            </label>
            <select
              id="sort-catalog"
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="border border-[#E4DDD3] bg-[#FFFFFF] px-3.5 py-2 text-xs text-[#1C1917] rounded-[2px] focus:border-[#1C1917]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {fragrances.length === 0 ? (
        <div className="my-16 border border-[#E4DDD3] bg-[#FFFFFF] px-6 py-16 text-center">
          <p className="font-editorial text-3xl text-[#1C1917]">
            No compositions match this combination
          </p>
          <p className="mt-2 text-sm text-[#6B645C]">
            Adjust your olfactory filters or let our 4-step Scent Finder match your preferences.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetAll}
              className="border border-[#1C1917] bg-[#1C1917] px-6 py-3 text-xs uppercase tracking-[0.15em] text-[#FAF8F5] hover:bg-[#322C28] cursor-pointer"
            >
              View All Fragrances
            </button>
            <Link
              to="/scent-finder"
              className="border border-[#1C1917] px-6 py-3 text-xs uppercase tracking-[0.15em] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5]"
            >
              Take Scent Finder
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {fragrances.map((item, idx) => (
            <ProductCard key={item.id} fragrance={item} priority={idx < 3} />
          ))}
        </div>
      )}
    </div>
  );
}
