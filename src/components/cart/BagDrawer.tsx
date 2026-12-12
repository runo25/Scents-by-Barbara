import { Link, useNavigate } from 'react-router-dom';
import { Check, Gift, Sparkles, Trash2 } from 'lucide-react';
import {
  COMPLIMENTARY_VIAL_OPTIONS,
  getFragranceBySlug,
} from '../../data/fragrances';
import { FREE_SHIPPING_THRESHOLD, useStore } from '../../context/StoreContext';
import { Drawer } from '../ui/Drawer';
import { Button } from '../ui/Button';
import { QuantityStepper } from '../ui/QuantityStepper';

export function BagDrawer() {
  const navigate = useNavigate();
  const {
    bag,
    bagCount,
    subtotal,
    isBagOpen,
    closeBag,
    updateItemQuantity,
    removeItem,
    toggleComplimentaryVial,
  } = useStore();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckout = () => {
    closeBag();
    navigate('/checkout');
  };

  return (
    <Drawer
      open={isBagOpen}
      onClose={closeBag}
      title="Your Shopping Bag"
      subtitle={
        bagCount === 0
          ? 'Hand-wrapped in signature Belgian linen'
          : `${bagCount} ${bagCount === 1 ? 'creation' : 'creations'} curated`
      }
      footer={
        bag.items.length > 0 ? (
          <div className="space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#6B645C]">
                <span>Signature Linen Presentation &amp; 2ml Vials</span>
                <span className="text-[#3D5A45]">Complimentary</span>
              </div>
              <div className="flex items-center justify-between text-[#6B645C]">
                <span>Express Delivery</span>
                <span>
                  {remainingForFreeShipping === 0 ? (
                    <span className="text-[#3D5A45]">Complimentary</span>
                  ) : (
                    'Calculated at checkout'
                  )}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#E4DDD3] pt-3">
                <span className="eyebrow text-[#1C1917]">Subtotal</span>
                <span className="font-editorial text-2xl text-[#1C1917]">${subtotal}</span>
              </div>
            </div>
            <Button fullWidth size="lg" onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </div>
        ) : undefined
      }
    >
      {/* Free Shipping Progress */}
      <div className="mb-6 border border-[#E4DDD3] bg-[#FAF8F5] px-4 py-3.5">
        <p className="text-xs text-[#1C1917]">
          {remainingForFreeShipping === 0 ? (
            <span className="inline-flex items-center gap-1.5 text-[#3D5A45] font-medium">
              <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
              You have unlocked complimentary express shipping.
            </span>
          ) : (
            <>
              Add <span className="font-medium text-[#8C6D32]">${remainingForFreeShipping}</span>{' '}
              more for complimentary express shipping.
            </>
          )}
        </p>
        <div className="mt-2.5 h-[2px] w-full bg-[#E4DDD3]">
          <div
            className="h-full bg-[#B5924C] transition-all duration-500"
            style={{ width: `${shippingProgress}%` }}
          />
        </div>
      </div>

      {bag.items.length === 0 ? (
        <div className="py-12 text-center">
          <p className="font-editorial text-2xl text-[#1C1917]">
            Your fragrance wardrobe awaits
          </p>
          <p className="mt-2 text-sm text-[#6B645C]">
            Explore our small-batch perfumes, artisan colognes, and linen discovery coffrets.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Button
              onClick={() => {
                closeBag();
                navigate('/shop');
              }}
            >
              Explore the Collection
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                closeBag();
                navigate('/scent-finder');
              }}
            >
              Take the Scent Finder
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Bag Line Items */}
          <ul className="divide-y divide-[#E4DDD3] border-b border-[#E4DDD3]">
            {bag.items.map((item) => {
              const fragrance = getFragranceBySlug(item.slug);
              if (!fragrance) return null;
              const size =
                fragrance.sizes.find((s) => s.id === item.sizeId) ?? fragrance.sizes[0];
              return (
                <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                  <Link
                    to={`/product/${fragrance.slug}`}
                    onClick={closeBag}
                    className="h-24 w-20 shrink-0 overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]"
                  >
                    <img
                      src={fragrance.image}
                      alt={fragrance.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${fragrance.slug}`}
                          onClick={closeBag}
                          className="font-editorial text-lg leading-tight text-[#1C1917] hover:text-[#8C6D32]"
                        >
                          {fragrance.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => void removeItem(item.key)}
                          aria-label={`Remove ${fragrance.name}`}
                          className="text-[#6B645C] hover:text-[#9E473B] transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.25} />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#6B645C]">
                        {fragrance.concentration} · {size.label}
                      </p>

                      {item.engravingText && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#8C6D32]">
                          <Sparkles className="h-3 w-3" strokeWidth={1.25} />
                          Engraving: “{item.engravingText}”
                        </p>
                      )}
                      {item.giftNote && (
                        <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6B645C]">
                          <Gift className="h-3 w-3 text-[#8C6D32]" strokeWidth={1.25} />
                          Note: “{item.giftNote}”
                        </p>
                      )}
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <QuantityStepper
                        value={item.quantity}
                        onChange={(next) => void updateItemQuantity(item.key, next)}
                        label={`Quantity for ${fragrance.name}`}
                      />
                      <span className="text-sm font-medium text-[#1C1917]">
                        ${size.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Complimentary 2ml Discovery Vials */}
          <div className="border border-[#E4DDD3] bg-[#FAF8F5] p-4">
            <div className="flex items-baseline justify-between gap-2">
              <p className="eyebrow text-[#8C6D32]">Complimentary 2ml Vials</p>
              <span className="text-[11px] text-[#6B645C]">
                {bag.complimentaryVials.length}/2 selected
              </span>
            </div>
            <p className="mt-1 text-xs text-[#6B645C]">
              Select up to two 2ml glass discovery vials to accompany your parcel.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-1.5">
              {COMPLIMENTARY_VIAL_OPTIONS.slice(0, 6).map((vial) => {
                const selected = bag.complimentaryVials.includes(vial.slug);
                return (
                  <button
                    key={vial.slug}
                    type="button"
                    onClick={() => void toggleComplimentaryVial(vial.slug)}
                    className={`flex items-center justify-between border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#1C1917] bg-[#FFFFFF] text-[#1C1917]'
                        : 'border-[#E4DDD3] bg-transparent text-[#6B645C] hover:border-[#8C6D32]'
                    }`}
                  >
                    <span className="truncate pr-2">
                      <span className="font-medium text-[#1C1917]">{vial.name}</span>
                      <span className="ml-1.5 text-[11px] text-[#6B645C]">
                        · {vial.scentFamilyLabel}
                      </span>
                    </span>
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                        selected
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                          : 'border-[#E4DDD3]'
                      }`}
                    >
                      {selected && <Check className="h-2.5 w-2.5" strokeWidth={2} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </Drawer>
  );
}
