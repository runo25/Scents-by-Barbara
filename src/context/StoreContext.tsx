import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getFragranceBySlug } from '../data/fragrances';
import { cartService } from '../services/cartService';
import { wishlistService } from '../services/wishlistService';
import type { BagState, Fragrance } from '../types';
import { ToastStack, type ToastMessage } from '../components/ui/Toast';

export const FREE_SHIPPING_THRESHOLD = 150;

interface AddToBagInput {
  slug: string;
  sizeId: string;
  quantity?: number;
  engravingText?: string;
  giftNote?: string;
  openDrawer?: boolean;
}

interface StoreContextValue {
  bag: BagState;
  bagCount: number;
  subtotal: number;
  wishlist: string[];
  isBagOpen: boolean;
  isSearchOpen: boolean;
  quickViewFragrance: Fragrance | null;
  openBag: () => void;
  closeBag: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (fragrance: Fragrance) => void;
  closeQuickView: () => void;
  addToBag: (input: AddToBagInput) => Promise<void>;
  updateItemQuantity: (key: string, quantity: number) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
  toggleComplimentaryVial: (slug: string) => Promise<void>;
  clearBag: () => Promise<void>;
  toggleWishlist: (slug: string) => Promise<void>;
  isWishlisted: (slug: string) => boolean;
  pushToast: (text: string, detail?: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagState>({
    items: [],
    complimentaryVials: ['velvet-rose-and-oud', 'santal-and-fig-leaf'],
  });
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewFragrance, setQuickViewFragrance] = useState<Fragrance | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    void cartService.getBag().then(setBag);
    void wishlistService.getSlugs().then(setWishlist);
  }, []);

  // Global Cmd/Ctrl + K search shortcut
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const pushToast = useCallback((text: string, detail?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, detail }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToBag = useCallback(
    async ({
      slug,
      sizeId,
      quantity = 1,
      engravingText,
      giftNote,
      openDrawer = true,
    }: AddToBagInput) => {
      const fragrance = getFragranceBySlug(slug);
      if (!fragrance) return;
      const size = fragrance.sizes.find((s) => s.id === sizeId) ?? fragrance.sizes[0];
      const next = await cartService.addItem(bag, {
        slug,
        sizeId: size.id,
        quantity,
        engravingText: engravingText?.trim() || undefined,
        giftNote: giftNote?.trim() || undefined,
      });
      setBag(next);
      if (openDrawer) {
        setQuickViewFragrance(null);
        setIsBagOpen(true);
      } else {
        pushToast('Added to Bag', `${fragrance.name} · ${size.label}`);
      }
    },
    [bag, pushToast]
  );

  const updateItemQuantity = useCallback(
    async (key: string, quantity: number) => {
      const items =
        quantity <= 0
          ? bag.items.filter((item) => item.key !== key)
          : bag.items.map((item) => (item.key === key ? { ...item, quantity } : item));
      const next = await cartService.saveBag({ ...bag, items });
      setBag(next);
    },
    [bag]
  );

  const removeItem = useCallback(
    async (key: string) => {
      const items = bag.items.filter((item) => item.key !== key);
      const next = await cartService.saveBag({ ...bag, items });
      setBag(next);
    },
    [bag]
  );

  const toggleComplimentaryVial = useCallback(
    async (slug: string) => {
      const exists = bag.complimentaryVials.includes(slug);
      let nextVials: string[];
      if (exists) {
        nextVials = bag.complimentaryVials.filter((v) => v !== slug);
      } else if (bag.complimentaryVials.length >= 2) {
        nextVials = [bag.complimentaryVials[1], slug];
      } else {
        nextVials = [...bag.complimentaryVials, slug];
      }
      const next = await cartService.saveBag({ ...bag, complimentaryVials: nextVials });
      setBag(next);
    },
    [bag]
  );

  const clearBag = useCallback(async () => {
    const next = await cartService.clearBag(true);
    setBag(next);
  }, []);

  const toggleWishlist = useCallback(
    async (slug: string) => {
      const fragrance = getFragranceBySlug(slug);
      const wasSaved = wishlist.includes(slug);
      const next = await wishlistService.toggle(slug);
      setWishlist(next);
      if (fragrance) {
        pushToast(
          wasSaved ? 'Removed from Saved' : 'Saved to Wishlist',
          fragrance.name
        );
      }
    },
    [wishlist, pushToast]
  );

  const isWishlisted = useCallback(
    (slug: string) => wishlist.includes(slug),
    [wishlist]
  );

  const bagCount = useMemo(
    () => bag.items.reduce((sum, item) => sum + item.quantity, 0),
    [bag.items]
  );

  const subtotal = useMemo(() => {
    return bag.items.reduce((sum, item) => {
      const fragrance = getFragranceBySlug(item.slug);
      if (!fragrance) return sum;
      const size = fragrance.sizes.find((s) => s.id === item.sizeId) ?? fragrance.sizes[0];
      return sum + size.price * item.quantity;
    }, 0);
  }, [bag.items]);

  const value: StoreContextValue = useMemo(
    () => ({
      bag,
      bagCount,
      subtotal,
      wishlist,
      isBagOpen,
      isSearchOpen,
      quickViewFragrance,
      openBag: () => setIsBagOpen(true),
      closeBag: () => setIsBagOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openQuickView: (f) => setQuickViewFragrance(f),
      closeQuickView: () => setQuickViewFragrance(null),
      addToBag,
      updateItemQuantity,
      removeItem,
      toggleComplimentaryVial,
      clearBag,
      toggleWishlist,
      isWishlisted,
      pushToast,
    }),
    [
      bag,
      bagCount,
      subtotal,
      wishlist,
      isBagOpen,
      isSearchOpen,
      quickViewFragrance,
      addToBag,
      updateItemQuantity,
      removeItem,
      toggleComplimentaryVial,
      clearBag,
      toggleWishlist,
      isWishlisted,
      pushToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
