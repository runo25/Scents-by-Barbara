import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';
import { SectionHeader } from '../components/ui/SectionHeader';

export function JournalPage() {
  const [featured, ...rest] = JOURNAL_ARTICLES;

  return (
    <div className="mx-auto max-w-[1360px] px-5 py-14 md:px-8 lg:px-12 lg:py-20">
      <SectionHeader
        eyebrow="The Olfactory Journal"
        title={
          <>
            Essays on <em className="italic">Craft, Layering</em> &amp; Ritual
          </>
        }
        description="Field notes from Barbara A. Amato’s blending table on concentration architecture, botanical preservation, and composing a personal fragrance wardrobe."
      />

      {/* Featured Lead Essay */}
      {featured && (
        <Link
          to={`/journal/${featured.slug}`}
          className="group mt-12 grid grid-cols-1 overflow-hidden border border-[#E4DDD3] bg-[#FFFFFF] lg:grid-cols-12"
        >
          <div className="aspect-[4/3] lg:aspect-auto lg:col-span-7 overflow-hidden bg-[#F2EDE4]">
            <img
              src={featured.heroImage}
              alt={featured.title}
              fetchPriority="high"
              className="editorial-image-zoom h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between p-8 md:p-12 lg:col-span-5">
            <div>
              <p className="eyebrow text-[#8C6D32]">
                {featured.category} · {featured.readTime}
              </p>
              <h2 className="mt-3 font-editorial text-3xl md:text-4xl leading-tight text-[#1C1917] group-hover:text-[#8C6D32] transition-colors">
                {featured.title}
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-[#6B645C]">{featured.excerpt}</p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-[#E4DDD3] pt-5">
              <span className="text-xs text-[#6B645C]">
                By {featured.author} · {featured.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.15em] text-[#1C1917] group-hover:text-[#8C6D32]">
                Read Essay
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Remaining Essays */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {rest.map((article) => (
          <Link
            key={article.slug}
            to={`/journal/${article.slug}`}
            className="group flex flex-col border border-[#E4DDD3] bg-[#FFFFFF]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2EDE4]">
              <img
                src={article.heroImage}
                alt={article.title}
                loading="lazy"
                decoding="async"
                className="editorial-image-zoom h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <p className="eyebrow text-[#8C6D32]">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-2.5 font-editorial text-2xl md:text-3xl leading-snug text-[#1C1917] group-hover:text-[#8C6D32] transition-colors">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#6B645C]">{article.excerpt}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E4DDD3] pt-4 text-xs">
                <span className="text-[#6B645C]">{article.publishedDate}</span>
                <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.15em] text-[#1C1917] group-hover:text-[#8C6D32]">
                  Read
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
