import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function OurStoryPage() {
  return (
    <div>
      {/* Editorial Header */}
      <section className="border-b border-[#E4DDD3] bg-[#F2EDE4]">
        <div className="mx-auto max-w-[1360px] px-5 py-16 md:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="eyebrow text-[#8C6D32]">The Maison · scentsbybarbara.com</p>
              <h1 className="mt-3 font-editorial text-[2.6rem] md:text-[3.8rem] leading-[1.06] text-[#1C1917]">
                Founded by <em className="italic">Barbara A. Amato</em>
              </h1>
              <p className="mt-6 text-[0.975rem] leading-[1.8] text-[#6B645C]">
                Scents by Barbara was born from a quiet conviction: that fine perfumery belongs
                in unhurried rituals, honest raw materials, and compositions worn for personal
                pleasure rather than fleeting noise.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#E4DDD3] bg-[#EAE3D7]">
                <img
                  src="/images/atelier-barbara.jpg"
                  alt="Barbara A. Amato's sunlit perfumery blending table"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Body */}
      <section className="mx-auto max-w-[760px] px-5 py-16 md:py-24 space-y-12">
        <div>
          <p className="eyebrow text-[#8C6D32]">01 · A Study in Botanical Restraint</p>
          <h2 className="mt-2.5 font-editorial text-3xl md:text-4xl text-[#1C1917]">
            From Handwritten Formula Cards to Numbered Glass Flacons
          </h2>
          <p className="mt-5 text-[0.95rem] leading-[1.85] text-[#6B645C]">
            For years, Barbara A. Amato kept linen notebooks filled with sensory impressions—the
            mineral hush of Atlantic salt drying on travertine, the dry sweetness of Florentine
            orris butter, the smoked stillness of Atlas cedarwood after rain. When she established
            Scents by Barbara, she rejected mass-market shortcuts in favor of short, transparent
            ingredient lists built around extraordinary naturals.
          </p>
          <p className="mt-4 text-[0.95rem] leading-[1.85] text-[#6B645C]">
            Every perfume and cologne in the collection is blended in small batches and cold-macerated
            for six to nine weeks in dark glass before hand-pouring. No artificial dyes, no
            phthalates, and no rushed bottling schedules—only patient balance between radiant
            opening notes and skin-hugging drydowns.
          </p>
        </div>

        <blockquote className="border-y border-[#E4DDD3] py-8 font-editorial text-2xl md:text-3xl italic leading-relaxed text-[#1C1917] text-center">
          “When you strip away ornament and listen closely to a single Isparta rose petal or
          cured vanilla pod, luxury stops shouting and begins to breathe.”
          <footer className="mt-4 not-italic eyebrow text-[#8C6D32]">
            — Barbara A. Amato, Founder &amp; Curatorial Director
          </footer>
        </blockquote>

        {/* Barnaby Studio Mascot Vignette */}
        <div className="border border-[#E4DDD3] bg-[#FFFFFF] p-8 md:p-10">
          <p className="eyebrow text-[#8C6D32]">02 · Life Inside the Atelier</p>
          <h2 className="mt-2 font-editorial text-3xl text-[#1C1917]">
            Quiet Company: A Note on <em className="italic">Barnaby</em>
          </h2>
          <p className="mt-4 text-[0.95rem] leading-[1.8] text-[#6B645C]">
            No portrait of the Scents by Barbara studio would be complete without mentioning{' '}
            <strong className="font-medium text-[#1C1917]">Barnaby</strong>, Barbara’s beloved
            studio mascot and most loyal afternoon companion. While strictly kept out of the raw
            blending vault, Barnaby presides warmly over the sunlit linen-wrapping table—reminding
            everyone who passes through our doors that true luxury is always hospitable, affectionate,
            and grounded in daily joy.
          </p>
          <p className="mt-3 text-xs italic text-[#8C6D32]">
            A portion of every seasonal Discovery Wardrobe purchase supports local companion-animal
            welfare initiatives in Barnaby’s honor.
          </p>
        </div>

        {/* Three Pillars */}
        <div>
          <p className="eyebrow text-[#8C6D32]">03 · Atelier Standards</p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-[#E4DDD3] pt-6">
            <div>
              <h3 className="font-editorial text-2xl text-[#1C1917]">Traceable Harvests</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B645C]">
                Direct partnerships for Calabrian bergamot, Haitian vetiver, Isparta rose, and
                Sava-region Madagascar vanilla pods.
              </p>
            </div>
            <div>
              <h3 className="font-editorial text-2xl text-[#1C1917]">Archival Vessels</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B645C]">
                Heavyweight crystal glass flacons, weighted magnetic caps, and unbleached Belgian
                linen coffrets crafted to keep and refill.
              </p>
            </div>
            <div>
              <h3 className="font-editorial text-2xl text-[#1C1917]">Clean Formulation</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B645C]">
                100% cruelty-free, vegan mineral ambergris accords, zero parabens, zero synthetic
                colorants, and organic grape-derived carrier spirit.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-4">
          <Link to="/shop">
            <Button size="lg">
              Explore the Collection
              <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
            </Button>
          </Link>
          <Link to="/scent-finder">
            <Button variant="outline" size="lg">
              Take the Scent Finder
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
