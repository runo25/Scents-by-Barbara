import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Drawer } from '../ui/Drawer';
import { Button } from '../ui/Button';
import { FragrancePyramid } from './FragrancePyramid';

export function QuickViewDrawer() {
  const {
    quickViewFragrance,
    closeQuickView,
    addToBag,
    toggleWishlist,
    isWishlisted,
  } = useStore();
  const [sizeId, setSizeId] = useState('');

  useEffect(() => {
    if (!quickViewFragrance) return;
    const preferred =
      quickViewFragrance.sizes.find((s) => s.id === '50ml') ??
      quickViewFragrance.sizes[0];
    setSizeId(preferred.id);
  }, [quickViewFragrance]);

  if (!quickViewFragrance) {
    return (
      <Drawer open={false} onClose={closeQuickView} title="Fragrance Preview">
        <div />
      </Drawer>
    );
  }

  const activeSize =
    quickViewFragrance.sizes.find((s) => s.id === sizeId) ??
    quickViewFragrance.sizes[0];
  const saved = isWishlisted(quickViewFragrance.slug);

  return (
    <Drawer
      open={Boolean(quickViewFragrance)}
      onClose={closeQuickView}
      title={quickViewFragrance.name}
      subtitle={`${quickViewFragrance.concentration} · ${quickViewFragrance.oilConcentration}`}
      footer={
        <div className="space-y-3">
          <Button
            fullWidth
            onClick={() =>
              void addToBag({
                slug: quickViewFragrance.slug,
                sizeId: activeSize.id,
                quantity: 1,
                openDrawer: true,
              })
            }
          >
            Add to Bag — ${activeSize.price}
          </Button>
          <Link
            to={`/product/${quickViewFragrance.slug}`}
            onClick={closeQuickView}
            className="flex items-center justify-center gap-2 py-2 text-xs uppercase tracking-[0.15em] text-[#8C6D32] hover:text-[#1C1917] transition-colors"
          >
            Full Details, Engraving &amp; Reviews
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
          </Link>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]">
          <img
            src={quickViewFragrance.image}
            alt={quickViewFragrance.name}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={() => void toggleWishlist(quickViewFragrance.slug)}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-[#E4DDD3] bg-[#FAF8F5]/95 text-[#1C1917] hover:text-[#8C6D32] transition-colors cursor-pointer"
          >
            <Heart
              className={`h-4 w-4 ${saved ? 'fill-[#8C6D32] text-[#8C6D32]' : ''}`}
              strokeWidth={1.25}
            />
          </button>
        </div>

        <p className="text-[0.9375rem] leading-[1.7] text-[#6B645C]">
          {quickViewFragrance.shortDescription}
        </p>

        {/* Size Selector */}
        <div>
          <p className="eyebrow text-[#1C1917]">Select Flacon Size</p>
          <div className="mt-2.5 grid grid-cols-1 gap-2">
            {quickViewFragrance.sizes.map((size) => {
              const selected = size.id === activeSize.id;
              return (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => setSizeId(size.id)}
                  className={`flex items-center justify-between border px-4 py-3 text-left rounded-[2px] transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#1C1917] bg-[#FAF8F5]'
                      : 'border-[#E4DDD3] bg-[#FFFFFF] hover:border-[#8C6D32]'
                  }`}
                >
                  <div>
                    <span className="text-sm font-medium text-[#1C1917]">
                      {size.label}
                    </span>
                    <span className="ml-2 text-xs text-[#6B645C]">{size.volumeMl}</span>
                    <p className="text-xs text-[#6B645C]">{size.detail}</p>
                  </div>
                  <span className="text-sm font-medium text-[#1C1917]">${size.price}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Olfactory Pyramid */}
        <div>
          <p className="eyebrow mb-3 text-[#8C6D32]">Olfactory Architecture</p>
          <FragrancePyramid fragrance={quickViewFragrance} compact />
        </div>
      </div>
    </Drawer>
  );
}
