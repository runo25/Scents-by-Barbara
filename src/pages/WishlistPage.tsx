import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { getFragranceBySlug } from '../data/fragrances';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/shop/ProductCard';
import { Button } from '../components/ui/Button';

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedFragrances = wishlist
    .map((slug) => getFragranceBySlug(slug))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <div className="mx-auto max-w-[1360px] px-5 py-14 md:px-8 lg:px-12 lg:py-20">
      <div className="border-b border-[#E4DDD3] pb-8">
        <p className="eyebrow text-[#8C6D32]">Personal Archive</p>
        <h1 className="mt-2.5 font-editorial text-[2.5rem] md:text-[3.5rem] leading-[1.08] text-[#1C1917]">
          Saved <em className="italic">Wishlist</em>
        </h1>
        <p className="mt-3 text-sm text-[#6B645C]">
          {savedFragrances.length === 0
            ? 'Save your favorite compositions to revisit, compare pyramids, or add to your bag anytime.'
            : `${savedFragrances.length} saved ${savedFragrances.length === 1 ? 'composition' : 'compositions'} in your private wardrobe.`}
        </p>
      </div>

      {savedFragrances.length === 0 ? (
        <div className="my-16 border border-[#E4DDD3] bg-[#FFFFFF] px-6 py-16 text-center">
          <Heart className="mx-auto h-8 w-8 text-[#B5924C]" strokeWidth={1.25} />
          <p className="mt-4 font-editorial text-3xl text-[#1C1917]">
            Your saved wardrobe is currently empty
          </p>
          <p className="mt-2 max-w-md mx-auto text-sm text-[#6B645C]">
            Tap the heart icon on any perfume, cologne, or discovery coffret to keep it close.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/shop">
              <Button>Explore the Collection</Button>
            </Link>
            <Link to="/scent-finder">
              <Button variant="outline">Take the Scent Finder</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {savedFragrances.map((item) => (
            <ProductCard key={item.id} fragrance={item} />
          ))}
        </div>
      )}
    </div>
  );
}
