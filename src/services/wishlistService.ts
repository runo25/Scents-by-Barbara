import { readStorage, STORAGE_KEYS, writeStorage } from './storage';

export const wishlistService = {
  async getSlugs(): Promise<string[]> {
    return readStorage<string[]>(STORAGE_KEYS.WISHLIST, []);
  },

  async toggle(slug: string): Promise<string[]> {
    const current = readStorage<string[]>(STORAGE_KEYS.WISHLIST, []);
    const exists = current.includes(slug);
    const next = exists ? current.filter((s) => s !== slug) : [...current, slug];
    writeStorage(STORAGE_KEYS.WISHLIST, next);
    return next;
  },
};
