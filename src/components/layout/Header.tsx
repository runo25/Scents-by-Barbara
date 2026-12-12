import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Drawer } from '../ui/Drawer';

const LEFT_NAV = [
  { label: 'Perfumes', to: '/shop?category=perfumes' },
  { label: 'Colognes', to: '/shop?category=colognes' },
  { label: 'Discovery Sets', to: '/shop?category=discovery-sets' },
];

const RIGHT_NAV = [
  { label: 'Scent Finder', to: '/scent-finder' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Journal', to: '/journal' },
];

export function Header() {
  const { pathname, search } = useLocation();
  const { bagCount, wishlist, openBag, openSearch } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fullPath = `${pathname}${search}`;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E4DDD3]">
      {/* Announcement Bar */}
      <div className="bg-[#1C1917] px-4 py-2 text-center text-[11px] tracking-[0.14em] text-[#FAF8F5]">
        <span className="uppercase">
          Complimentary express shipping on orders over $150 · Hand-wrapped signature packaging
        </span>
      </div>

      {/* Main Header */}
      <div className="mx-auto flex h-[74px] max-w-[1360px] items-center justify-between px-5 md:px-8 lg:px-12">
        {/* Mobile Menu Trigger + Desktop Left Nav */}
        <div className="flex items-center gap-6 lg:flex-1">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center text-[#1C1917] hover:text-[#8C6D32] lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" strokeWidth={1.25} />
          </button>

          <nav aria-label="Primary collections" className="hidden lg:flex lg:items-center lg:gap-7">
            {LEFT_NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                data-active={fullPath === item.to}
                className="link-editorial text-[11.5px] font-medium uppercase tracking-[0.15em] text-[#1C1917] hover:text-[#8C6D32] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Centered Brand Wordmark */}
        <Link
          to="/"
          className="text-center shrink-0 group"
          aria-label="Scents by Barbara Home"
        >
          <span className="block font-editorial text-[1.45rem] md:text-[1.7rem] tracking-[0.14em] uppercase text-[#1C1917] group-hover:text-[#8C6D32] transition-colors">
            Scents by Barbara
          </span>
          <span className="hidden md:block text-[9px] uppercase tracking-[0.26em] text-[#6B645C] -mt-0.5">
            Fine Fragrance Atelier
          </span>
        </Link>

        {/* Right Nav + Utility Actions */}
        <div className="flex items-center justify-end gap-4 md:gap-6 lg:flex-1">
          <nav aria-label="Maison pages" className="hidden lg:flex lg:items-center lg:gap-7 mr-2">
            {RIGHT_NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                data-active={pathname === item.to || pathname.startsWith(`${item.to}/`)}
                className="link-editorial text-[11.5px] font-medium uppercase tracking-[0.15em] text-[#1C1917] hover:text-[#8C6D32] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search collection"
            title="Search (Ctrl+K)"
            className="inline-flex h-9 w-9 items-center justify-center text-[#1C1917] hover:text-[#8C6D32] transition-colors cursor-pointer"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.25} />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Saved wishlist (${wishlist.length} items)`}
            className="relative inline-flex h-9 w-9 items-center justify-center text-[#1C1917] hover:text-[#8C6D32] transition-colors"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.25} />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8C6D32] px-1 text-[9.5px] font-medium text-[#FAF8F5]">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openBag}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="relative inline-flex h-9 items-center gap-1.5 pl-1 text-[#1C1917] hover:text-[#8C6D32] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.25} />
            <span className="text-[11px] font-medium tracking-[0.08em]">
              ({bagCount})
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        side="left"
        title="Scents by Barbara"
        subtitle="Fine Fragrance Atelier"
      >
        <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E4DDD3]">
          {[
            { label: 'All Creations', to: '/shop' },
            ...LEFT_NAV,
            { label: 'Unisex Extraits', to: '/shop?category=unisex' },
            ...RIGHT_NAV,
            { label: `Saved Wishlist (${wishlist.length})`, to: '/wishlist' },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className="py-4 font-editorial text-2xl text-[#1C1917] hover:text-[#8C6D32] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 border-t border-[#E4DDD3] pt-6 text-xs leading-relaxed text-[#6B645C]">
          <p className="eyebrow text-[#8C6D32]">Atelier Concierge</p>
          <p className="mt-2">concierge@scentsbybarbara.com</p>
          <p className="mt-1">Complimentary express shipping on orders over $150.</p>
        </div>
      </Drawer>
    </header>
  );
}
