import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronRight, Gift, Heart, Sparkles, Star } from 'lucide-react';
import { FRAGRANCES, getFragranceBySlug } from '../data/fragrances';
import { reviewService } from '../services/reviewService';
import type { CustomerReview } from '../types';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Accordion } from '../components/ui/Accordion';
import { FragrancePyramid } from '../components/shop/FragrancePyramid';
import { ProductCard } from '../components/shop/ProductCard';

export function ProductDetailPage() {
  const { slug = '' } = useParams();
  const fragrance = getFragranceBySlug(slug);
  const { addToBag, toggleWishlist, isWishlisted, pushToast } = useStore();

  const [selectedSizeId, setSelectedSizeId] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const [engravingText, setEngravingText] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [showPersonalization, setShowPersonalization] = useState(false);

  // Local reviews state
  const [customReviews, setCustomReviews] = useState<CustomerReview[]>([]);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [revAuthor, setRevAuthor] = useState('');
  const [revLocation, setRevLocation] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revBody, setRevBody] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!fragrance) return;
    const preferred =
      fragrance.sizes.find((s) => s.id === '50ml') ?? fragrance.sizes[0];
    setSelectedSizeId(preferred.id);
    setActiveImage(fragrance.image);
    setEngravingText('');
    setGiftNote('');
    setShowPersonalization(false);
    setReviewFormOpen(false);
    void reviewService.getCustomReviews(fragrance.slug).then(setCustomReviews);
  }, [fragrance]);

  if (!fragrance) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-28 text-center">
        <p className="eyebrow text-[#8C6D32]">Atelier Archive</p>
        <h1 className="mt-3 font-editorial text-4xl text-[#1C1917]">
          This fragrance could not be found
        </h1>
        <p className="mt-3 text-sm text-[#6B645C]">
          Explore our complete collection of perfumes, colognes, and discovery coffrets.
        </p>
        <div className="mt-8">
          <Link to="/shop">
            <Button>Return to Collection</Button>
          </Link>
        </div>
      </div>
    );
  }

  const activeSize =
    fragrance.sizes.find((s) => s.id === selectedSizeId) ?? fragrance.sizes[0];
  const saved = isWishlisted(fragrance.slug);
  const allReviews = [...customReviews, ...fragrance.reviews];
  const avgRating = (
    allReviews.reduce((sum, r) => sum + r.rating, 0) / Math.max(1, allReviews.length)
  ).toFixed(1);

  const layeringFragrances = fragrance.layeringSlugs
    .map((s) => getFragranceBySlug(s))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  const related = FRAGRANCES.filter((f) => f.slug !== fragrance.slug).slice(0, 3);

  const handleReviewSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revTitle.trim() || !revBody.trim()) return;
    const added = await reviewService.addReview(fragrance.slug, {
      author: revAuthor,
      location: revLocation,
      rating: revRating,
      title: revTitle,
      body: revBody,
    });
    setCustomReviews((prev) => [added, ...prev]);
    setRevAuthor('');
    setRevLocation('');
    setRevRating(5);
    setRevTitle('');
    setRevBody('');
    setReviewFormOpen(false);
    pushToast('Impression Published', `Thank you for sharing your notes on ${fragrance.name}.`);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-5 py-10 md:px-8 lg:px-12 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#6B645C]">
        <Link to="/" className="hover:text-[#1C1917]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.25} />
        <Link to="/shop" className="hover:text-[#1C1917]">
          Collection
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.25} />
        <Link
          to={`/shop?category=${fragrance.category}`}
          className="hover:text-[#1C1917]"
        >
          {fragrance.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.25} />
        <span className="text-[#1C1917]">{fragrance.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial Gallery */}
        <div className="lg:col-span-6">
          <div className="sticky top-28 space-y-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]">
              <img
                src={activeImage || fragrance.image}
                alt={`${fragrance.name} — ${fragrance.concentration}`}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              {/* Live Engraving Plaque Preview */}
              {engravingText.trim() && fragrance.supportsEngraving && (
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 border border-[#B5924C]/60 bg-[#FAF8F5]/92 px-6 py-2.5 text-center backdrop-blur-sm">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#8C6D32]">
                    Flacon Engraving Preview
                  </p>
                  <p className="mt-0.5 font-editorial text-xl tracking-[0.16em] uppercase text-[#1C1917]">
                    {engravingText}
                  </p>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-3 gap-3">
              {fragrance.galleryImages.map((imgUrl, index) => {
                const isSelected = (activeImage || fragrance.image) === imgUrl;
                return (
                  <button
                    key={`${imgUrl}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-[4/3] overflow-hidden border bg-[#F2EDE4] transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#1C1917] opacity-100'
                        : 'border-[#E4DDD3] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${fragrance.name} view ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Fragrance Details & Commerce */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="stone">{fragrance.categoryLabel}</Badge>
            <Badge tone="bronze">{fragrance.oilConcentration}</Badge>
            {fragrance.isBestseller && <Badge tone="dark">Signature</Badge>}
          </div>

          <h1 className="mt-4 font-editorial text-[2.4rem] md:text-[3.25rem] leading-[1.06] text-[#1C1917]">
            {fragrance.name}
          </h1>
          <p className="mt-1.5 font-editorial text-xl italic text-[#6B645C]">
            {fragrance.subtitle}
          </p>

          {/* Rating & Price */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[#E4DDD3] py-4">
            <span className="font-editorial text-3xl text-[#1C1917]">${activeSize.price}</span>
            <a
              href="#client-impressions"
              className="inline-flex items-center gap-2 text-xs text-[#6B645C] hover:text-[#1C1917]"
            >
              <span className="flex gap-0.5 text-[#B5924C]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="h-3.5 w-3.5 fill-[#B5924C]" strokeWidth={1.25} />
                ))}
              </span>
              <span>
                {avgRating} ({allReviews.length} Impressions)
              </span>
            </a>
          </div>

          <p className="mt-6 text-[0.95rem] leading-[1.75] text-[#6B645C]">
            {fragrance.editorialStory}
          </p>

          <blockquote className="mt-5 border-l border-[#B5924C] pl-4 text-sm italic leading-relaxed text-[#1C1917]">
            {fragrance.barbaraNote}
          </blockquote>

          {/* Size Selector */}
          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <p className="eyebrow text-[#1C1917]">Select Flacon Size</p>
              <span className="text-xs text-[#6B645C]">{activeSize.detail}</span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {fragrance.sizes.map((size) => {
                const selected = size.id === activeSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`border px-4 py-3.5 text-left rounded-[2px] transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                        : 'border-[#E4DDD3] bg-[#FFFFFF] text-[#1C1917] hover:border-[#8C6D32]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium">{size.label}</span>
                      <span className="text-sm">${size.price}</span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] ${
                        selected ? 'text-[#FAF8F5]/75' : 'text-[#6B645C]'
                      }`}
                    >
                      {size.volumeMl}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Complimentary Personalization (Engraving & Gift Note) */}
          <div className="mt-6 border border-[#E4DDD3] bg-[#FAF8F5]">
            <button
              type="button"
              onClick={() => setShowPersonalization((prev) => !prev)}
              aria-expanded={showPersonalization}
              className="flex w-full items-center justify-between px-4 py-3.5 text-left cursor-pointer hover:bg-[#F2EDE4]/60 transition-colors"
            >
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#1C1917]">
                <Sparkles className="h-4 w-4 text-[#8C6D32]" strokeWidth={1.25} />
                {fragrance.supportsEngraving
                  ? 'Complimentary Flacon Engraving & Gift Note'
                  : 'Add a Complimentary Handwritten Gift Note'}
              </span>
              <span className="text-xs text-[#8C6D32]">
                {showPersonalization ? 'Hide' : 'Personalize'}
              </span>
            </button>

            {showPersonalization && (
              <div className="space-y-4 border-t border-[#E4DDD3] px-4 py-4 bg-[#FFFFFF]">
                {fragrance.supportsEngraving && (
                  <div>
                    <div className="flex items-baseline justify-between">
                      <label htmlFor="flacon-engraving" className="eyebrow text-[#1C1917]">
                        Glass Engraving (Optional)
                      </label>
                      <span className="text-[11px] text-[#6B645C]">
                        {engravingText.length}/16 characters
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6B645C]">
                      Hand-etched in subtle serif capitals along the flacon shoulder.
                    </p>
                    <input
                      id="flacon-engraving"
                      type="text"
                      maxLength={16}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value)}
                      placeholder="e.g., B.A. · PARIS"
                      className="sbb-input mt-2 uppercase tracking-[0.14em]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="gift-card-note" className="eyebrow text-[#1C1917]">
                    Handwritten Linen Card Note (Optional)
                  </label>
                  <textarea
                    id="gift-card-note"
                    rows={2}
                    maxLength={180}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Inscribe a personal message on our heavyweight cotton card..."
                    className="sbb-input mt-2"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Primary Actions */}
          <div className="mt-7 flex gap-3">
            <Button
              size="lg"
              fullWidth
              onClick={() =>
                void addToBag({
                  slug: fragrance.slug,
                  sizeId: activeSize.id,
                  quantity: 1,
                  engravingText,
                  giftNote,
                  openDrawer: true,
                })
              }
            >
              Add to Bag — ${activeSize.price}
            </Button>
            <button
              type="button"
              onClick={() => void toggleWishlist(fragrance.slug)}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={saved}
              className={`flex w-14 shrink-0 items-center justify-center border rounded-[2px] transition-colors cursor-pointer ${
                saved
                  ? 'border-[#8C6D32] bg-[#FAF8F5] text-[#8C6D32]'
                  : 'border-[#1C1917] bg-transparent text-[#1C1917] hover:border-[#8C6D32] hover:text-[#8C6D32]'
              }`}
            >
              <Heart
                className={`h-5 w-5 ${saved ? 'fill-[#8C6D32]' : ''}`}
                strokeWidth={1.25}
              />
            </button>
          </div>

          {/* Atelier Assurances */}
          <div className="mt-6 grid grid-cols-1 gap-2 border-t border-[#E4DDD3] pt-5 text-xs text-[#6B645C] sm:grid-cols-2">
            <span className="inline-flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-[#3D5A45]" strokeWidth={1.5} />
              Complimentary express shipping over $150
            </span>
            <span className="inline-flex items-center gap-2">
              <Gift className="h-3.5 w-3.5 text-[#8C6D32]" strokeWidth={1.25} />
              Includes 2 complimentary 2ml discovery vials
            </span>
          </div>

          {/* Olfactory Pyramid */}
          <div className="mt-10">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <p className="eyebrow text-[#8C6D32]">Olfactory Pyramid &amp; Presence</p>
              <span className="text-xs text-[#6B645C]">
                {fragrance.seasons.join(' · ')} — {fragrance.timeOfDay}
              </span>
            </div>
            <FragrancePyramid fragrance={fragrance} />
          </div>

          {/* Native Details Accordions */}
          <div className="mt-10" id="client-impressions">
            <Accordion
              ariaLabel="Fragrance specifications and impressions"
              items={[
                {
                  id: 'ingredients',
                  label: 'Ingredients & Botanical Provenance',
                  defaultOpen: true,
                  content: <p>{fragrance.ingredientsAndProvenance}</p>,
                },
                {
                  id: 'layering',
                  label: 'Layering Recommendations',
                  content: (
                    <div className="space-y-4">
                      <p>{fragrance.layeringGuidance}</p>
                      {layeringFragrances.length > 0 && (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {layeringFragrances.map((pair) => (
                            <Link
                              key={pair.id}
                              to={`/product/${pair.slug}`}
                              className="flex items-center gap-3 border border-[#E4DDD3] bg-[#FAF8F5] p-3 hover:border-[#8C6D32] transition-colors"
                            >
                              <img
                                src={pair.image}
                                alt={pair.name}
                                loading="lazy"
                                className="h-14 w-12 object-cover bg-[#F2EDE4]"
                              />
                              <div className="min-w-0">
                                <p className="font-editorial text-lg leading-tight text-[#1C1917] truncate">
                                  {pair.name}
                                </p>
                                <p className="text-xs text-[#6B645C]">{pair.scentFamilyLabel}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ),
                },
                {
                  id: 'shipping',
                  label: 'Shipping, Presentation & Returns',
                  content: (
                    <div className="space-y-2.5">
                      <p>
                        Every order arrives wrapped in unbleached linen tissue inside our
                        embossed archival box, sealed with brushed champagne ribbon and two
                        complimentary 2ml discovery vials chosen by you in your bag.
                      </p>
                      <p>
                        Express courier shipping is complimentary on orders of $150 or more.
                        Unopened flacons may be returned within 30 days—try the matching 2ml vial
                        first before breaking the box seal.
                      </p>
                    </div>
                  ),
                },
                {
                  id: 'reviews',
                  label: 'Client Impressions',
                  meta: `(${allReviews.length})`,
                  defaultOpen: true,
                  content: (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-xs text-[#6B645C]">
                          Average rating: <strong className="text-[#1C1917]">{avgRating}/5.0</strong>{' '}
                          across {allReviews.length} verified impressions
                        </p>
                        <button
                          type="button"
                          onClick={() => setReviewFormOpen((prev) => !prev)}
                          className="text-xs font-medium uppercase tracking-[0.14em] text-[#8C6D32] hover:text-[#1C1917] cursor-pointer"
                        >
                          {reviewFormOpen ? 'Cancel' : 'Write an Impression'}
                        </button>
                      </div>

                      {reviewFormOpen && (
                        <form
                          onSubmit={handleReviewSubmit}
                          className="space-y-4 border border-[#E4DDD3] bg-[#FAF8F5] p-5"
                        >
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label htmlFor="rev-author" className="eyebrow text-[#1C1917]">
                                Your Name
                              </label>
                              <input
                                id="rev-author"
                                type="text"
                                required
                                autoComplete="name"
                                value={revAuthor}
                                onChange={(e) => setRevAuthor(e.target.value)}
                                className="sbb-input mt-1.5"
                              />
                            </div>
                            <div>
                              <label htmlFor="rev-location" className="eyebrow text-[#1C1917]">
                                City &amp; State
                              </label>
                              <input
                                id="rev-location"
                                type="text"
                                value={revLocation}
                                onChange={(e) => setRevLocation(e.target.value)}
                                placeholder="e.g., Savannah, GA"
                                className="sbb-input mt-1.5"
                              />
                            </div>
                          </div>

                          <div>
                            <span className="eyebrow text-[#1C1917] block">Rating</span>
                            <div className="mt-1.5 flex gap-1.5">
                              {[1, 2, 3, 4, 5].map((val) => (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => setRevRating(val)}
                                  aria-label={`Rate ${val} out of 5`}
                                  className="p-1 cursor-pointer"
                                >
                                  <Star
                                    className={`h-4 w-4 ${
                                      val <= revRating
                                        ? 'fill-[#B5924C] text-[#B5924C]'
                                        : 'text-[#D4CCC0]'
                                    }`}
                                    strokeWidth={1.25}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label htmlFor="rev-title" className="eyebrow text-[#1C1917]">
                              Headline
                            </label>
                            <input
                              id="rev-title"
                              type="text"
                              required
                              value={revTitle}
                              onChange={(e) => setRevTitle(e.target.value)}
                              className="sbb-input mt-1.5"
                            />
                          </div>

                          <div>
                            <label htmlFor="rev-body" className="eyebrow text-[#1C1917]">
                              Your Impression
                            </label>
                            <textarea
                              id="rev-body"
                              rows={3}
                              required
                              value={revBody}
                              onChange={(e) => setRevBody(e.target.value)}
                              className="sbb-input mt-1.5"
                            />
                          </div>

                          <Button type="submit" size="sm">
                            Publish Impression
                          </Button>
                        </form>
                      )}

                      <div className="divide-y divide-[#E4DDD3]">
                        {allReviews.map((review) => (
                          <div key={review.id} className="py-4 first:pt-0">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex gap-0.5 text-[#B5924C]">
                                {[1, 2, 3, 4, 5].map((n) => (
                                  <Star
                                    key={n}
                                    className={`h-3 w-3 ${
                                      n <= review.rating ? 'fill-[#B5924C]' : 'text-[#E4DDD3]'
                                    }`}
                                    strokeWidth={1.25}
                                  />
                                ))}
                              </div>
                              <span className="text-[11px] text-[#6B645C]">{review.date}</span>
                            </div>
                            <p className="mt-2 font-editorial text-xl text-[#1C1917]">
                              {review.title}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#6B645C]">
                              {review.body}
                            </p>
                            <p className="mt-2 text-[11px] uppercase tracking-[0.12em] text-[#8C6D32]">
                              {review.author} · {review.location}
                              {review.verified ? ' · Verified Collector' : ''}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Complementary Compositions */}
      <section className="mt-24 border-t border-[#E4DDD3] pt-16">
        <p className="eyebrow text-[#8C6D32]">Continue Exploring</p>
        <h2 className="mt-2 font-editorial text-3xl md:text-4xl text-[#1C1917]">
          From the Same <em className="italic">Atelier</em>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} fragrance={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
