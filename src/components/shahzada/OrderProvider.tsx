"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PricedItem } from "@/data/menu";

type Quantities = Record<string, number>;

export type OrderLine = {
  item: PricedItem;
  quantity: number;
  lineTotal: number;
};

type OrderContextValue = {
  items: PricedItem[];
  quantities: Quantities;
  lines: OrderLine[];
  itemCount: number;
  total: number;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  removeLine: (id: string) => void;
  clear: () => void;
  isSheetOpen: boolean;
  openSheet: () => void;
  closeSheet: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({
  items,
  children,
}: {
  items: PricedItem[];
  children: ReactNode;
}) {
  const [quantities, setQuantities] = useState<Quantities>({});
  const [isSheetOpen, setSheetOpen] = useState(false);

  const itemMap = useMemo(
    () =>
      Object.fromEntries(items.map((item) => [item.id, item])) as Record<
        string,
        PricedItem
      >,
    [items],
  );

  const increment = useCallback(
    (id: string) => {
      if (!itemMap[id]) return;
      setQuantities((current) => ({
        ...current,
        [id]: Math.min(99, (current[id] ?? 0) + 1),
      }));
    },
    [itemMap],
  );

  const decrement = useCallback((id: string) => {
    setQuantities((current) => {
      const next = current[id] ?? 0;
      if (next <= 0) return current;
      if (next === 1) {
        const copy = { ...current };
        delete copy[id];
        return copy;
      }
      return { ...current, [id]: next - 1 };
    });
  }, []);

  const removeLine = useCallback((id: string) => {
    setQuantities((current) => {
      if (!(id in current)) return current;
      const copy = { ...current };
      delete copy[id];
      return copy;
    });
  }, []);

  const clear = useCallback(() => setQuantities({}), []);
  const openSheet = useCallback(() => setSheetOpen(true), []);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  const value = useMemo<OrderContextValue>(() => {
    const lines: OrderLine[] = items
      .filter((item) => (quantities[item.id] ?? 0) > 0)
      .map((item) => {
        const quantity = quantities[item.id] ?? 0;
        return { item, quantity, lineTotal: quantity * item.price };
      });

    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
    const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);

    return {
      items,
      quantities,
      lines,
      itemCount,
      total,
      increment,
      decrement,
      removeLine,
      clear,
      isSheetOpen,
      openSheet,
      closeSheet,
    };
  }, [
    items,
    quantities,
    increment,
    decrement,
    removeLine,
    clear,
    isSheetOpen,
    openSheet,
    closeSheet,
  ]);

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder(): OrderContextValue {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used inside an OrderProvider");
  }
  return context;
}
