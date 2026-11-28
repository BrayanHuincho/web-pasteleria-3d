import type { CartItem, CartProduct } from '../../lib/types';

type Listener = (items: readonly CartItem[]) => void;
type ChangeKind = 'add' | 'update' | 'remove';

const STORAGE_KEY = 'nubelia:cart:v1';

const load = (): CartItem[] => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((i) => i && typeof i.id === 'string' && i.qty > 0) : [];
  } catch {
    return [];
  }
};

let items: CartItem[] = load();
const listeners = new Set<Listener>();
const addListeners = new Set<(item: CartProduct) => void>();

const commit = (kind: ChangeKind, product?: CartProduct) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
  listeners.forEach((fn) => fn(items));
  if (kind === 'add' && product) addListeners.forEach((fn) => fn(product));
};

export const cart = {
  get items(): readonly CartItem[] {
    return items;
  },
  get count() {
    return items.reduce((n, i) => n + i.qty, 0);
  },
  get total() {
    return items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },
  quantityOf(id: string) {
    return items.find((i) => i.id === id)?.qty ?? 0;
  },

  add(product: CartProduct) {
    const existing = items.find((i) => i.id === product.id);
    items = existing
      ? items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      : [...items, { ...product, qty: 1 }];
    commit('add', product);
  },

  change(id: string, delta: number) {
    items = items.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0);
    commit('update');
  },

  remove(id: string) {
    items = items.filter((i) => i.id !== id);
    commit('remove');
  },

  subscribe(fn: Listener) {
    listeners.add(fn);
    fn(items);
    return () => listeners.delete(fn);
  },

  onAdd(fn: (item: CartProduct) => void) {
    addListeners.add(fn);
    return () => addListeners.delete(fn);
  },
};
