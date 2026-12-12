import { FRAGRANCES, getFragranceBySlug } from '../data/fragrances';
import { JOURNAL_ARTICLES, getJournalArticleBySlug } from '../data/journal';
import type {
  ConcentrationType,
  Fragrance,
  FragranceCategory,
  JournalArticle,
  ScentFamily,
} from '../types';

export interface CatalogQuery {
  category?: FragranceCategory | 'all';
  family?: ScentFamily | 'all';
  concentration?: ConcentrationType | 'all';
  search?: string;
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'intensity';
}

export const catalogService = {
  async listFragrances(query: CatalogQuery = {}): Promise<Fragrance[]> {
    let results = [...FRAGRANCES];

    if (query.category && query.category !== 'all') {
      results = results.filter((item) => item.category === query.category);
    }

    if (query.family && query.family !== 'all') {
      results = results.filter(
        (item) =>
          item.scentFamily === query.family ||
          item.secondaryFamilies.includes(query.family as ScentFamily)
      );
    }

    if (query.concentration && query.concentration !== 'all') {
      results = results.filter((item) => item.concentration === query.concentration);
    }

    if (query.search && query.search.trim()) {
      const q = query.search.trim().toLowerCase();
      results = results.filter((item) => {
        const haystack = [
          item.name,
          item.subtitle,
          item.categoryLabel,
          item.scentFamilyLabel,
          item.concentration,
          item.shortDescription,
          ...item.pyramid.top,
          ...item.pyramid.heart,
          ...item.pyramid.base,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    const minPrice = (f: Fragrance) => Math.min(...f.sizes.map((s) => s.price));

    switch (query.sort) {
      case 'price-asc':
        results.sort((a, b) => minPrice(a) - minPrice(b));
        break;
      case 'price-desc':
        results.sort((a, b) => minPrice(b) - minPrice(a));
        break;
      case 'intensity':
        results.sort(
          (a, b) =>
            b.sillageLevel + b.longevityLevel - (a.sillageLevel + a.longevityLevel)
        );
        break;
      default:
        results.sort((a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)));
    }

    return results;
  },

  async getBySlug(slug: string): Promise<Fragrance | undefined> {
    return getFragranceBySlug(slug);
  },

  async listJournal(): Promise<JournalArticle[]> {
    return JOURNAL_ARTICLES;
  },

  async getJournalBySlug(slug: string): Promise<JournalArticle | undefined> {
    return getJournalArticleBySlug(slug);
  },
};
