import type { BagState, CartItem } from '../types';
import { readStorage, STORAGE_KEYS, writeStorage } from './storage';

const DEFAULT_BAG: BagState = {
  items: [],
  complimentaryVials: ['velvet-rose-and-oud', 'santal-and-fig-leaf'],
};

export function makeCartKey(
  slug: string,
  sizeId: string,
  engravingText?: string,
  giftNote?: string
): string {
  return [
    slug,
    sizeId,
    (engravingText || '').trim().toUpperCase(),
    (giftNote || '').trim(),
  ].join('::');
}

export const cartService = {
  async getBag(): Promise<BagState> {
    return readStorage<BagState>(STORAGE_KEYS.BAG, DEFAULT_BAG);
  },

  async saveBag(bag: BagState): Promise<BagState> {
    writeStorage(STORAGE_KEYS.BAG, bag);
    return bag;
  },

  async addItem(
    bag: BagState,
    payload: Omit<CartItem, 'key'>
  ): Promise<BagState> {
    const key = makeCartKey(
      payload.slug,
      payload.sizeId,
      payload.engravingText,
      payload.giftNote
    );
    const existing = bag.items.find((item) => item.key === key);
    const items = existing
      ? bag.items.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(10, item.quantity + payload.quantity) }
            : item
        )
      : [...bag.items, { ...payload, key }];

    const next: BagState = { ...bag, items };
    writeStorage(STORAGE_KEYS.BAG, next);
    return next;
  },

  async clearBag(preserveVials = true): Promise<BagState> {
    const current = readStorage<BagState>(STORAGE_KEYS.BAG, DEFAULT_BAG);
    const next: BagState = {
      items: [],
      complimentaryVials: preserveVials ? current.complimentaryVials : [],
    };
    writeStorage(STORAGE_KEYS.BAG, next);
    return next;
  },
};
