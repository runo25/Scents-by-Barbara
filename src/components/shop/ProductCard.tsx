import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import type { Fragrance } from '../../types';
import { useStore } from '../../context/StoreContext';
import { Badge } from '../ui/Badge';

interface ProductCardProps {
  fragrance: Fragrance;
  priority?: boolean;
}

export function ProductCard({ fragrance, priority = false }: ProductCardProps) {
  const defaultSize =
    fragrance.sizes.find((s) => s.id === '50ml') ?? fragrance.sizes[0];
  const [selectedSizeId, setSelectedSizeId] = useState(defaultSize.id);
  const { addToBag, openQuickView, toggleWishlist, isWishlisted } = useStore();

  const selectedSize =
    fragrance.sizes.find((s) => s.id === selectedSizeId) ?? fragrance.sizes[0];
  const saved = isWishlisted(fragrance.slug);

  return (
    <article className="group flex flex-col bg-transparent">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2EDE4] border border-[#E4DDD3]">
        <Link
          to={`/product/${fragrance.slug}`}
          className="block h-full w-full"
          aria-label={`View ${fragrance.name}`}
        >
          <img
            src={fragrance.image}
            alt={`${fragrance.name} — ${fragrance.concentration} flacon`}
            loading={priority ? undefined : 'lazy'}
            decoding="async"
            className="editorial-image-zoom h-full w-full object-cover"
          />
        </Link>

        {/* Top badges & wishlist */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {fragrance.isBestseller && <Badge tone="dark">Signature</Badge>}
            {fragrance.isNew && <Badge tone="bronze">New Release</Badge>}
          </div>
          <button
            type="button"
            onClick={() => void toggleWishlist(fragrance.slug)}
            aria-label={
              saved
                ? `Remove ${fragrance.name} from wishlist`
                : `Save ${fragrance.name} to wishlist`
            }
            aria-pressed={saved}
            className="pointer-events-auto flex h-9 w-9 items-center justify-center bg-[#FAF8F5]/90 text-[#1C1917] border border-[#E4DDD3] hover:border-[#8C6D32] hover:text-[#8C6D32] transition-colors cursor-pointer"
          >
            <Heart
              className={`h-4 w-4 ${saved ? 'fill-[#8C6D32] text-[#8C6D32]' : ''}`}
              strokeWidth={1.25}
            />
          </button>
        </div>

        {/* Hover Quick View & Add overlay */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex gap-2 opacity-100 md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={() => openQuickView(fragrance)}
            aria-label={`Quick view ${fragrance.name}`}
            className="pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center bg-[#FFFFFF]/95 text-[#1C1917] border border-[#E4DDD3] hover:border-[#1C1917] transition-colors cursor-pointer"
          >
            <Eye className="h-4 w-4" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            onClick={() =>
              void addToBag({
                slug: fragrance.slug,
                sizeId: selectedSize.id,
                quantity: 1,
                openDrawer: true,
              })
            }
            className="pointer-events-auto flex-1 bg-[#1C1917]/95 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#FAF8F5] hover:bg-[#8C6D32] transition-colors cursor-pointer"
          >
            Add to Bag · ${selectedSize.price}
          </button>
        </div>
      </div>

      {/* Product metadata */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <p className="eyebrow text-[#8C6D32]">{fragrance.concentration}</p>
          <span className="text-sm font-medium text-[#1C1917]">${selectedSize.price}</span>
        </div>

        <h3 className="mt-1.5 font-editorial text-[1.45rem] leading-snug text-[#1C1917]">
          <Link
            to={`/product/${fragrance.slug}`}
            className="hover:text-[#8C6D32] transition-colors"
          >
            {fragrance.name}
          </Link>
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-[#6B645C]">
          {fragrance.pyramid.top[0]} · {fragrance.pyramid.heart[0]} · {fragrance.pyramid.base[0]}
        </p>

        {/* Inline size pills */}
        <div className="mt-3.5 flex flex-wrap gap-1.5 pt-1">
          {fragrance.sizes.map((size) => {
            const active = size.id === selectedSize.id;
            return (
              <button
                key={size.id}
                type="button"
                onClick={() => setSelectedSizeId(size.id)}
                className={`px-2.5 py-1 text-[11px] tracking-[0.06em] rounded-[2px] border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                    : 'border-[#E4DDD3] bg-transparent text-[#6B645C] hover:border-[#8C6D32] hover:text-[#1C1917]'
                }`}
              >
                {size.label}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
