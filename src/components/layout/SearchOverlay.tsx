import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { FRAGRANCES, getStartingPrice } from '../../data/fragrances';
import { useStore } from '../../context/StoreContext';
import { Modal } from '../ui/Modal';

const POPULAR_NOTES = ['Oud', 'Bergamot', 'Vanilla', 'Sandalwood', 'Jasmine', 'Tonka', 'Sea Salt'];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FRAGRANCES.filter((f) => f.isBestseller);
    return FRAGRANCES.filter((item) => {
      const haystack = [
        item.name,
        item.subtitle,
        item.scentFamilyLabel,
        item.concentration,
        item.categoryLabel,
        ...item.pyramid.top,
        ...item.pyramid.heart,
        ...item.pyramid.base,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <Modal open={isSearchOpen} onClose={closeSearch} title="Search Collection" hideHeader>
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 border-b border-[#1C1917] pb-3.5">
          <Search className="h-5 w-5 shrink-0 text-[#8C6D32]" strokeWidth={1.25} />
          <label htmlFor="sbb-global-search" className="sr-only">
            Search fragrances, olfactory notes, or scent families
          </label>
          <input
            ref={inputRef}
            id="sbb-global-search"
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by scent name or note (e.g., Bergamot, Oud, Vanilla, Fig)..."
            className="w-full bg-transparent text-base text-[#1C1917] placeholder:text-[#9A9288] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="inline-flex h-8 w-8 items-center justify-center text-[#6B645C] hover:text-[#1C1917] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </div>

        {/* Olfactory note suggestions */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="eyebrow text-[#6B645C] mr-1">Explore Notes:</span>
          {POPULAR_NOTES.map((note) => (
            <button
              key={note}
              type="button"
              onClick={() => setQuery(note)}
              className={`border px-2.5 py-1 text-xs rounded-[2px] transition-colors cursor-pointer ${
                query.toLowerCase() === note.toLowerCase()
                  ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                  : 'border-[#E4DDD3] bg-[#FAF8F5] text-[#6B645C] hover:border-[#8C6D32] hover:text-[#1C1917]'
              }`}
            >
              {note}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="mt-6">
          <p className="eyebrow text-[#8C6D32]">
            {query.trim()
              ? `${matches.length} ${matches.length === 1 ? 'Composition' : 'Compositions'} Found`
              : 'Maison Signatures'}
          </p>

          {matches.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-editorial text-2xl text-[#1C1917]">
                No exact fragrance matched “{query}”
              </p>
              <p className="mt-2 text-sm text-[#6B645C]">
                Try searching an individual ingredient such as Cedar, Rose, Pear, or Ambergris, or
                let our Scent Finder guide you.
              </p>
              <Link
                to="/scent-finder"
                onClick={closeSearch}
                className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#8C6D32] hover:text-[#1C1917]"
              >
                Take the Scent Finder
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
              </Link>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {matches.slice(0, 6).map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  onClick={closeSearch}
                  className="group flex items-center gap-4 border border-[#E4DDD3] bg-[#FAF8F5] p-3 hover:border-[#8C6D32] transition-colors"
                >
                  <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#F2EDE4]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#8C6D32]">
                      {item.concentration}
                    </p>
                    <p className="mt-0.5 font-editorial text-lg leading-snug text-[#1C1917] truncate">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B645C] truncate">
                      {item.pyramid.top[0]}, {item.pyramid.heart[0]}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#1C1917]">
                      From ${getStartingPrice(item)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
