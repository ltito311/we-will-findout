import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import menu from "../data/menu.json";
import { canOrder, type Menu, type OrderableItem } from "./types";

const MENU = menu as Menu;

export interface CartLine {
  item: OrderableItem;
  qty: number;
}

interface CartApi {
  lines: CartLine[];
  count: number;
  /** Sum of priced lines; null when no line has a confirmed price. */
  total: number | null;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  add: (id: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartApi | null>(null);

const ALL_ITEMS: OrderableItem[] = [...MENU.shakes, ...MENU.food];

function findItem(id: string): OrderableItem | undefined {
  return ALL_ITEMS.find((i) => i.id === id);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isOpen, setOpen] = useState(false);

  const add = useCallback((id: string) => {
    const item = findItem(id);
    if (!item || !canOrder(item)) return;
    setQuantities((q) => ({ ...q, [id]: (q[id] ?? 0) + 1 }));
  }, []);

  const increment = add;

  const decrement = useCallback((id: string) => {
    setQuantities((q) => {
      const next = { ...q };
      const qty = (next[id] ?? 0) - 1;
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setQuantities((q) => {
      const next = { ...q };
      delete next[id];
      return next;
    });
  }, []);

  const clear = useCallback(() => setQuantities({}), []);

  const value = useMemo<CartApi>(() => {
    const lines: CartLine[] = Object.entries(quantities)
      .map(([id, qty]) => {
        const item = findItem(id);
        return item ? { item, qty } : null;
      })
      .filter((l): l is CartLine => l !== null);
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const priced = lines.filter((l) => l.item.price != null);
    const total =
      priced.length > 0
        ? priced.reduce((sum, l) => sum + (l.item.price ?? 0) * l.qty, 0)
        : null;
    return {
      lines,
      count,
      total,
      isOpen,
      setOpen,
      add,
      increment,
      decrement,
      remove,
      clear,
    };
  }, [quantities, isOpen, add, increment, decrement, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
