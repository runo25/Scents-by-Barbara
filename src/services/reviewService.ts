import type { CustomerReview } from '../types';
import { readStorage, STORAGE_KEYS, writeStorage } from './storage';

type StoredReviewsMap = Record<string, CustomerReview[]>;

export const reviewService = {
  async getCustomReviews(slug: string): Promise<CustomerReview[]> {
    const map = readStorage<StoredReviewsMap>(STORAGE_KEYS.REVIEWS, {});
    return map[slug] ?? [];
  },

  async addReview(
    slug: string,
    input: { author: string; location: string; rating: number; title: string; body: string }
  ): Promise<CustomerReview> {
    const map = readStorage<StoredReviewsMap>(STORAGE_KEYS.REVIEWS, {});
    const created: CustomerReview = {
      id: `rev-${Date.now()}`,
      author: input.author.trim(),
      location: input.location.trim() || 'United States',
      rating: input.rating,
      title: input.title.trim(),
      body: input.body.trim(),
      date: new Date().toISOString().slice(0, 10),
      verified: true,
    };
    const nextList = [created, ...(map[slug] ?? [])];
    writeStorage(STORAGE_KEYS.REVIEWS, { ...map, [slug]: nextList });
    return created;
  },
};
