import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getJournalArticleBySlug } from '../data/journal';
import { getFragranceBySlug } from '../data/fragrances';
import { ProductCard } from '../components/shop/ProductCard';
import { Button } from '../components/ui/Button';

export function JournalArticlePage() {
  const { slug = '' } = useParams();
  const article = getJournalArticleBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!article) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-28 text-center">
        <p className="eyebrow text-[#8C6D32]">The Olfactory Journal</p>
        <h1 className="mt-3 font-editorial text-4xl text-[#1C1917]">Essay not found</h1>
        <div className="mt-8">
          <Link to="/journal">
            <Button>Back to Journal</Button>
          </Link>
        </div>
      </div>
    );
  }

  const featuredFragrances = article.featuredFragranceSlugs
    .map((s) => getFragranceBySlug(s))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <article className="mx-auto max-w-[1360px] px-5 py-12 md:px-8 lg:px-12 lg:py-16">
      <Link
        to="/journal"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#8C6D32] hover:text-[#1C1917]"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
        All Journal Essays
      </Link>

      <header className="mx-auto mt-8 max-w-[760px] text-center">
        <p className="eyebrow text-[#8C6D32]">
          {article.category} · {article.readTime}
        </p>
        <h1 className="mt-3 font-editorial text-[2.25rem] md:text-[3.35rem] leading-[1.08] text-[#1C1917]">
          {article.title}
        </h1>
        <p className="mt-4 text-sm text-[#6B645C]">
          By <strong className="font-medium text-[#1C1917]">{article.author}</strong> ·{' '}
          {article.publishedDate}
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-[960px] overflow-hidden border border-[#E4DDD3] bg-[#F2EDE4]">
        <div className="aspect-[16/9]">
          <img
            src={article.heroImage}
            alt={article.title}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[720px] space-y-10">
        <p className="font-editorial text-2xl italic leading-relaxed text-[#1C1917]">
          {article.excerpt}
        </p>

        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-editorial text-3xl text-[#1C1917]">{section.heading}</h2>
            {section.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-[0.975rem] leading-[1.85] text-[#6B645C]">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* Mentioned Fragrances */}
      {featuredFragrances.length > 0 && (
        <section className="mt-20 border-t border-[#E4DDD3] pt-16">
          <p className="eyebrow text-[#8C6D32]">Mentioned in This Essay</p>
          <h2 className="mt-2 font-editorial text-3xl text-[#1C1917]">
            Featured <em className="italic">Compositions</em>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredFragrances.map((f) => (
              <ProductCard key={f.id} fragrance={f} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
