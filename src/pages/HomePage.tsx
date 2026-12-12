import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { FRAGRANCES, SCENT_FAMILIES } from '../data/fragrances';
import type { ScentFamily } from '../types';
import { ProductCard } from '../components/shop/ProductCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

const CLIENT_IMPRESSIONS = [
  {
    quote:
      'Velvet Rose & Oud is the rare extrait that draws people closer rather than filling a room. Ten hours later on cashmere, the amber drydown still feels like candlelight.',
    author: 'Camille Laurent',
    location: 'New York, NY',
    fragrance: 'Velvet Rose & Oud · 100ml',
  },
  {
    quote:
      'Midnight Cedar & Bergamot has zero synthetic edge—pure cold-pressed citrus peel, Atlas cedarwood, and dry Haitian vetiver. It has completely replaced everything else on my shelf.',
    author: 'Julian Mercer',
    location: 'San Francisco, CA',
    fragrance: 'Midnight Cedar & Bergamot · 50ml',
  },
  {
    quote:
      'Opening the Signature Discovery Wardrobe felt like unwrapping an archival monograph. Living with each 10ml atomizer over two weeks led me straight to Santal & Fig Leaf.',
    author: 'Victoria Alcott',
    location: 'Philadelphia, PA',
    fragrance: 'The Signature Discovery Wardrobe',
  },
];

export function HomePage() {
  const [activeFamily, setActiveFamily] = useState<ScentFamily>('woody');

  const bestsellers = FRAGRANCES.filter((f) => f.isBestseller).slice(0, 4);
  const currentFamilyMeta =
    SCENT_FAMILIES.find((f) => f.id === activeFamily) ?? SCENT_FAMILIES[0];
  const familyMatches = FRAGRANCES.filter(
    (f) =>
      f.category !== 'discovery-sets' &&
      (f.scentFamily === activeFamily || f.secondaryFamilies.includes(activeFamily))
  ).slice(0, 3);

  return (
    <div>
      {/* 1. Full-Bleed Editorial Hero */}
      <section className="relative min-h-[78vh] lg:min-h-[84vh] w-full overflow-hidden border-b border-[#E4DDD3] bg-[#EAE3D7] flex items-center">
        <img
          src="/images/hero-atelier.jpg"
          alt="Scents by Barbara signature heavy crystal perfume flacon on honed travertine stone in late-afternoon sunlight"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center md:object-right"
        />
        {/* Soft left-side warm ivory scrim for effortless legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/92 via-[#FAF8F5]/68 to-transparent md:from-[#FAF8F5]/88 md:via-[#FAF8F5]/42 md:to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 py-20 md:px-8 lg:px-12">
          <div className="max-w-xl">
            <p className="eyebrow text-[#8C6D32]">Autumn / Winter Atelier Collection</p>
            <h1 className="mt-4 font-editorial text-[2.9rem] leading-[1.03] tracking-[-0.02em] text-[#1C1917] sm:text-[3.75rem] lg:text-[4.65rem]">
              Quiet luxury, <br />
              <em className="italic font-normal text-[#8C6D32]">distilled</em> in glass.
            </h1>
            <p className="mt-6 max-w-md text-[0.95rem] leading-[1.72] text-[#3F3A35]">
              Small-batch perfumes, artisan colognes, and cold-macerated extraits personally
              composed by Barbara A. Amato from rare botanical absolutes.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link to="/shop">
                <Button size="lg">
                  Explore the Collection
                  <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                </Button>
              </Link>
              <Link to="/scent-finder">
                <Button variant="outline" size="lg" className="bg-[#FAF8F5]/75">
                  Take the Scent Finder
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-[#1C1917]/15 pt-5 text-[11px] uppercase tracking-[0.14em] text-[#4E4740]">
              <span>Cold-Macerated 6–9 Weeks</span>
              <span>Complimentary Engraving</span>
              <span>2 Free 2ml Vials Per Order</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Bestsellers */}
      <section className="mx-auto max-w-[1360px] px-5 py-20 md:px-8 lg:px-12 lg:py-28">
        <SectionHeader
          eyebrow="Maison Signatures"
          title={
            <>
              Our Most <em className="italic">Sought-After</em> Compositions
            </>
          }
          description="Select a flacon size directly below or preview the full olfactory pyramid before adding to your wardrobe."
          action={
            <Link
              to="/shop"
              className="link-editorial text-xs font-medium uppercase tracking-[0.15em] text-[#1C1917] hover:text-[#8C6D32]"
            >
              View All 10 Creations
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
            </Link>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((fragrance) => (
            <ProductCard key={fragrance.id} fragrance={fragrance} />
          ))}
        </div>
      </section>

      {/* 3. Interactive Olfactory Mood & Scent Family Explorer */}
      <section className="border-y border-[#E4DDD3] bg-[#F2EDE4]">
        <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-8 lg:px-12 lg:py-28">
          <SectionHeader
            eyebrow="Olfactory Library"
            title={
              <>
                Explore by <em className="italic">Scent Family</em>
              </>
            }
            description="Select an olfactory family to study its raw botanicals and reveal the signature bottles composed around its core notes."
          />

          {/* Family Selector Tabs */}
          <div
            role="tablist"
            aria-label="Olfactory scent families"
            className="mt-10 flex flex-wrap gap-2 border-b border-[#E4DDD3] pb-6"
          >
            {SCENT_FAMILIES.map((family) => {
              const active = family.id === activeFamily;
              return (
                <button
                  key={family.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFamily(family.id)}
                  className={`px-5 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.15em] rounded-[2px] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                      : 'border-[#E4DDD3] bg-[#FAF8F5] text-[#1C1917] hover:border-[#8C6D32]'
                  }`}
                >
                  {family.label}
                </button>
              );
            })}
          </div>

          {/* Active Family Content */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Botanical Macro Card */}
            <div className="lg:col-span-4 border border-[#E4DDD3] bg-[#FAF8F5]">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#EAE3D7]">
                <img
                  src={currentFamilyMeta.image}
                  alt={`${currentFamilyMeta.label} botanical raw materials`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-all duration-700"
                />
              </div>
              <div className="p-6">
                <p className="eyebrow text-[#8C6D32]">{currentFamilyMeta.tagline}</p>
                <h3 className="mt-2 font-editorial text-3xl text-[#1C1917]">
                  {currentFamilyMeta.label}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#6B645C]">
                  {currentFamilyMeta.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E4DDD3] pt-4">
                  {currentFamilyMeta.signatureNotes.map((note) => (
                    <span
                      key={note}
                      className="border border-[#E4DDD3] bg-[#F2EDE4] px-2.5 py-1 text-[11px] text-[#1C1917]"
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/shop?family=${currentFamilyMeta.id}`}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-[#8C6D32] hover:text-[#1C1917]"
                >
                  Shop All {currentFamilyMeta.label} Scents
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                </Link>
              </div>
            </div>

            {/* Matching Bottles */}
            <div className="lg:col-span-8">
              <div className="flex items-baseline justify-between mb-6">
                <p className="eyebrow text-[#6B645C]">
                  Matching Creations in {currentFamilyMeta.label}
                </p>
                <span className="text-xs text-[#6B645C]">
                  {familyMatches.length} highlighted compositions
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {familyMatches.map((fragrance) => (
                  <ProductCard key={fragrance.id} fragrance={fragrance} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Split Editorial Feature — The Art of Fine Fragrance */}
      <section className="mx-auto max-w-[1360px] px-5 py-20 md:px-8 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]">
              <img
                src="/images/atelier-barbara.jpg"
                alt="Barbara A. Amato's sunlit fragrance blending table with amber apothecary bottles, blotter strips, and botanical formula notebook"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#8C6D32]">The Atelier · Founded by Barbara A. Amato</p>
            <h2 className="mt-3 font-editorial text-[2.25rem] md:text-[3rem] leading-[1.1] text-[#1C1917]">
              The Art of <em className="italic">Unhurried</em> Fine Fragrance
            </h2>
            <p className="mt-6 text-[0.95rem] leading-[1.75] text-[#6B645C]">
              Every bottle carrying the Scents by Barbara crest begins as a handwritten study in
              memory, texture, and botanical provenance. Working in small numbered batches, founder{' '}
              <strong className="font-medium text-[#1C1917]">Barbara A. Amato</strong> pairs
              single-origin absolutes—Isparta Damask rose, Calabrian bergamot, aged Mysore
              sandalwood—with patient cold maceration so each composition settles onto skin like
              fine linen.
            </p>
            <blockquote className="mt-7 border-l border-[#B5924C] pl-5 font-editorial text-xl italic leading-relaxed text-[#1C1917]">
              “A true signature scent should never announce itself before you enter the room; it
              should remain quietly unforgettable long after you have left.”
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/our-story">
                <Button variant="outline">Read Barbara’s Story</Button>
              </Link>
              <Link to="/journal">
                <Button variant="ghost" className="link-editorial">
                  Explore the Journal
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dual Category Spotlight */}
      <section className="border-t border-[#E4DDD3]">
        <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Signature Perfumes */}
            <Link
              to="/shop?category=perfumes"
              className="group relative block overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/warm-vanilla-cashmere.jpg"
                  alt="Signature Perfumes collection"
                  loading="lazy"
                  decoding="async"
                  className="editorial-image-zoom h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/78 via-[#1C1917]/18 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 text-[#FAF8F5]">
                <p className="eyebrow text-[#E4DDD3]">Extrait &amp; Eau de Parfum</p>
                <h3 className="mt-2 font-editorial text-4xl">Signature Perfumes</h3>
                <p className="mt-2 max-w-sm text-sm text-[#FAF8F5]/85">
                  Velvet Damask rose, cured Madagascar vanilla, luminous white tea, and crisp pear
                  blossom.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#FAF8F5]">
                  Discover Perfumes
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />
                </span>
              </div>
            </Link>

            {/* Artisan Colognes */}
            <Link
              to="/shop?category=colognes"
              className="group relative block overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/midnight-cedar-and-bergamot.jpg"
                  alt="Artisan Colognes collection"
                  loading="lazy"
                  decoding="async"
                  className="editorial-image-zoom h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/78 via-[#1C1917]/18 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 text-[#FAF8F5]">
                <p className="eyebrow text-[#E4DDD3]">Cologne &amp; Cologne Intense</p>
                <h3 className="mt-2 font-editorial text-4xl">Artisan Colognes</h3>
                <p className="mt-2 max-w-sm text-sm text-[#FAF8F5]/85">
                  Atlas cedarwood, roasted tonka noir, smoked vetiver, and sunlit mineral
                  ambergris.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#FAF8F5]">
                  Discover Colognes
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.25} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Discovery Sets Editorial Banner */}
      <section className="bg-[#1C1917] text-[#FAF8F5]">
        <div className="mx-auto max-w-[1360px] px-5 py-20 md:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="eyebrow text-[#B5924C]">Curated Discovery Coffrets</p>
              <h2 className="mt-3 font-editorial text-[2.25rem] md:text-[3rem] leading-[1.1] text-[#FAF8F5]">
                Live with Five Scents <br />
                Before Choosing <em className="italic text-[#B5924C]">Your One</em>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-[1.75] text-[#FAF8F5]/75">
                Housed in raw Belgian linen with magnetic 10ml glass vaporizers, our Signature
                Discovery Wardrobe and Gentleman’s Cologne Quartet include a redeemable privilege
                card toward your full-size 50ml or 100ml flacon.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link to="/shop?category=discovery-sets">
                  <Button variant="light" size="lg">
                    Shop Discovery Sets
                  </Button>
                </Link>
                <Link to="/scent-finder">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-[#FAF8F5]/45 text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#1C1917]"
                  >
                    Personal Scent Finder
                  </Button>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <Link
                to="/product/signature-discovery-wardrobe"
                className="group block overflow-hidden border border-[#FAF8F5]/15"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/signature-discovery-wardrobe.jpg"
                    alt="The Signature Discovery Wardrobe 5 x 10ml coffret"
                    loading="lazy"
                    decoding="async"
                    className="editorial-image-zoom h-full w-full object-cover"
                  />
                </div>
                <div className="bg-[#24201D] p-4">
                  <p className="font-editorial text-lg text-[#FAF8F5]">
                    Signature Discovery Wardrobe
                  </p>
                  <p className="mt-0.5 text-xs text-[#FAF8F5]/65">5 × 10ml · $118</p>
                </div>
              </Link>
              <Link
                to="/product/gentlemans-cologne-quartet"
                className="group block overflow-hidden border border-[#FAF8F5]/15"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/gentlemans-cologne-quartet.jpg"
                    alt="The Gentleman's Cologne Quartet 4 x 10ml coffret"
                    loading="lazy"
                    decoding="async"
                    className="editorial-image-zoom h-full w-full object-cover"
                  />
                </div>
                <div className="bg-[#24201D] p-4">
                  <p className="font-editorial text-lg text-[#FAF8F5]">
                    Gentleman’s Cologne Quartet
                  </p>
                  <p className="mt-0.5 text-xs text-[#FAF8F5]/65">4 × 10ml · $98</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Client Impressions */}
      <section className="mx-auto max-w-[1360px] px-5 py-20 md:px-8 lg:px-12 lg:py-28">
        <SectionHeader
          align="center"
          eyebrow="Client Impressions"
          title={
            <>
              Words from Our <em className="italic">Collectors</em>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLIENT_IMPRESSIONS.map((item) => (
            <figure
              key={item.author}
              className="flex flex-col justify-between border border-[#E4DDD3] bg-[#FFFFFF] p-8"
            >
              <div>
                <div className="flex gap-1 text-[#B5924C]" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-3.5 w-3.5 fill-[#B5924C]"
                      strokeWidth={1.25}
                    />
                  ))}
                </div>
                <blockquote className="mt-5 font-editorial text-xl leading-relaxed text-[#1C1917]">
                  “{item.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-7 border-t border-[#E4DDD3] pt-4">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#1C1917]">
                  {item.author}
                </p>
                <p className="mt-0.5 text-xs text-[#6B645C]">
                  {item.location} · {item.fragrance}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
