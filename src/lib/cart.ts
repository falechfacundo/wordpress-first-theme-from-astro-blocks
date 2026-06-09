import { useSyncExternalStore } from 'react';
import type { Product, SizeKey, SweetenerKey } from '@data/products';

export interface CartItem {
  /** Identificador único del item (producto + variantes) */
  lineId: string;
  productId: string;
  name: string;
  emoji: string;
  category: Product['category'];
  sizeKey: SizeKey;
  sizeLabel: string;
  sweetener: SweetenerKey | null;
  price: number;
  qty: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  isCheckoutOpen: boolean;
}

const STORAGE_KEY = 'costafrutal.cart.v1';

let state: CartState = { items: [], isOpen: false, isCheckoutOpen: false };
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

const persist = (next: CartState) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ items: next.items })
    );
  } catch {}
};

const hydrate = () => {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (Array.isArray(data.items)) {
      state = { ...state, items: data.items };
    }
  } catch {}
};

const setState = (patch: Partial<CartState>) => {
  state = { ...state, ...patch };
  if (patch.items !== undefined) persist(state);
  emit();
};

export const cartStore = {
  getState: () => state,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  hydrate,

  openCart: () => setState({ isOpen: true }),
  closeCart: () => setState({ isOpen: false }),
  toggleCart: () => setState({ isOpen: !state.isOpen }),

  openCheckout: () => setState({ isOpen: false, isCheckoutOpen: true }),
  closeCheckout: () => setState({ isCheckoutOpen: false }),
  goBackToCart: () => setState({ isOpen: true, isCheckoutOpen: false }),

  addItem: (item: Omit<CartItem, 'lineId' | 'qty'>) => {
    const lineId = `${item.productId}__${item.sizeKey}__${item.sweetener ?? 'none'}`;
    const existing = state.items.find((i) => i.lineId === lineId);
    let items: CartItem[];
    if (existing) {
      items = state.items.map((i) =>
        i.lineId === lineId ? { ...i, qty: i.qty + 1 } : i
      );
    } else {
      items = [...state.items, { ...item, lineId, qty: 1 }];
    }
    setState({ items, isOpen: true });
  },

  removeItem: (lineId: string) => {
    setState({ items: state.items.filter((i) => i.lineId !== lineId) });
  },

  updateQty: (lineId: string, qty: number) => {
    if (qty <= 0) {
      setState({ items: state.items.filter((i) => i.lineId !== lineId) });
      return;
    }
    setState({
      items: state.items.map((i) => (i.lineId === lineId ? { ...i, qty } : i)),
    });
  },

  clear: () => setState({ items: [] }),
};

/* React hook for components */
export function useCartStore<T>(selector: (s: CartState) => T): T {
  return useSyncExternalStore(
    cartStore.subscribe,
    () => selector(cartStore.getState()),
    () => selector(state)
  );
}

export const selectItems = (s: CartState) => s.items;
export const selectIsOpen = (s: CartState) => s.isOpen;
export const selectIsCheckoutOpen = (s: CartState) => s.isCheckoutOpen;

export const selectCount = (s: CartState) =>
  s.items.reduce((acc, i) => acc + i.qty, 0);

export const selectSubtotal = (s: CartState) =>
  s.items.reduce((acc, i) => acc + i.qty * i.price, 0);

export const formatUYU = (n: number) =>
  new Intl.NumberFormat('es-UY', {
    style: 'currency',
    currency: 'UYU',
    maximumFractionDigits: 0,
  }).format(n);
