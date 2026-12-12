import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { newsletterService } from '../../services/newsletterService';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    void newsletterService.getSubscription().then((rec) => {
      if (rec) setSubscribedEmail(rec.email);
    });
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const record = await newsletterService.subscribe(cleaned);
    setSubscribedEmail(record.email);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#E4DDD3] bg-[#F2EDE4] text-[#1C1917]">
      <div className="mx-auto max-w-[1360px] px-5 py-16 md:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <p className="font-editorial text-3xl tracking-[0.12em] uppercase text-[#1C1917]">
              Scents by Barbara
            </p>
            <p className="mt-3 max-w-md text-sm leading-[1.7] text-[#6B645C]">
              Small-batch perfumes, artisan colognes, and refillable discovery wardrobes composed
              with botanical restraint by Barbara A. Amato.
            </p>

            <div className="mt-8 max-w-md">
              <p className="eyebrow text-[#8C6D32]">The Atelier Dispatch</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B645C]">
                Receive private invitations to seasonal harvest releases, olfactory essays, and
                bespoke engraving events.
              </p>

              {subscribedEmail ? (
                <div className="mt-4 flex items-center gap-2.5 border border-[#3D5A45]/30 bg-[#FAF8F5] px-4 py-3 text-xs text-[#3D5A45]">
                  <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>
                    Welcome to the Atelier Dispatch. Invitations will arrive at{' '}
                    <strong className="font-medium">{subscribedEmail}</strong>.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-4">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address for the Atelier Dispatch
                  </label>
                  <div className="flex border-b border-[#1C1917] pb-1.5 focus-within:border-[#8C6D32]">
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your email address"
                      className="w-full bg-transparent text-sm text-[#1C1917] placeholder:text-[#6B645C] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="inline-flex items-center gap-1.5 pl-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#1C1917] hover:text-[#8C6D32] transition-colors cursor-pointer"
                    >
                      Join
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                    </button>
                  </div>
                  {error && <p className="mt-2 text-xs text-[#9E473B]">{error}</p>}
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div>
              <p className="eyebrow text-[#8C6D32]">Collection</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6B645C]">
                <li>
                  <Link to="/shop" className="hover:text-[#1C1917] transition-colors">
                    All Fragrances
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=perfumes"
                    className="hover:text-[#1C1917] transition-colors"
                  >
                    Signature Perfumes
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=colognes"
                    className="hover:text-[#1C1917] transition-colors"
                  >
                    Artisan Colognes
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=unisex"
                    className="hover:text-[#1C1917] transition-colors"
                  >
                    Unisex Extraits
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=discovery-sets"
                    className="hover:text-[#1C1917] transition-colors"
                  >
                    Discovery Coffrets
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow text-[#8C6D32]">The Maison</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6B645C]">
                <li>
                  <Link to="/our-story" className="hover:text-[#1C1917] transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link to="/scent-finder" className="hover:text-[#1C1917] transition-colors">
                    Scent Finder
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="hover:text-[#1C1917] transition-colors">
                    Fragrance Journal
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className="hover:text-[#1C1917] transition-colors">
                    Saved Wishlist
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-[#8C6D32]">Client Care</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6B645C]">
                <li>
                  <Link
                    to="/journal/preserving-fine-flacons-storage-ritual"
                    className="hover:text-[#1C1917] transition-colors"
                  >
                    Flacon Care &amp; Storage
                  </Link>
                </li>
                <li>
                  <Link
                    to="/journal/art-of-fragrance-layering"
                    className="hover:text-[#1C1917] transition-colors"
                  >
                    Layering Consultation
                  </Link>
                </li>
                <li>
                  <Link to="/checkout" className="hover:text-[#1C1917] transition-colors">
                    Complimentary Presentation
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:concierge@scentsbybarbara.com"
                    className="hover:text-[#1C1917] transition-colors"
                  >
                    concierge@scentsbybarbara.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E4DDD3] pt-7 text-xs text-[#6B645C] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Scents by Barbara · scentsbybarbara.com · All rights reserved.</p>
          <p className="tracking-[0.06em]">Curated by Barbara A. Amato · Small-Batch Fine Perfumery</p>
        </div>
      </div>
    </footer>
  );
}
