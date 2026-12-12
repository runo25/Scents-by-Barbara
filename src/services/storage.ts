export const STORAGE_KEYS = {
  BAG: 'sbb_bag_v1',
  WISHLIST: 'sbb_wishlist_v1',
  REVIEWS: 'sbb_reviews_v1',
  ORDERS: 'sbb_orders_v1',
  NEWSLETTER: 'sbb_newsletter_v1',
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Gracefully ignore storage quota errors in restricted browsing modes
  }
}
