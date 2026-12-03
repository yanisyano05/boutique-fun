'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react';

import type { CartLine, CatalogProduct } from '@/types/catalog';

/** Quantité maximale par ligne : une boutique ne laisse pas saisir 10 000 ceintures. */
const MAX_QUANTITY = 10;

type CartAction =
  | { type: 'AJOUT'; product: CatalogProduct }
  | { type: 'QUANTITE'; id: string; quantity: number }
  | { type: 'RETRAIT'; id: string };

function cartReducer(lines: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'AJOUT': {
      const existing = lines.find((line) => line.product.id === action.product.id);
      if (!existing) return [...lines, { product: action.product, quantity: 1 }];
      return lines.map((line) =>
        line.product.id === action.product.id
          ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + 1) }
          : line,
      );
    }
    case 'QUANTITE': {
      const quantity = Math.min(MAX_QUANTITY, Math.max(1, action.quantity));
      return lines.map((line) =>
        line.product.id === action.id ? { ...line, quantity } : line,
      );
    }
    case 'RETRAIT':
      return lines.filter((line) => line.product.id !== action.id);
    default:
      return lines;
  }
}

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: CatalogProduct) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Panier local. Rien n'est envoyé nulle part : le projet n'a pas de back-end, et
 * le contenu disparaît au rechargement. C'est le périmètre, pas un oubli.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const addItem = useCallback((product: CatalogProduct) => {
    dispatch({ type: 'AJOUT', product });
    setIsOpen(true);
  }, []);
  const setQuantity = useCallback(
    (id: string, quantity: number) => dispatch({ type: 'QUANTITE', id, quantity }),
    [],
  );
  const removeItem = useCallback(
    (id: string) => dispatch({ type: 'RETRAIT', id }),
    [],
  );

  const value = useMemo<CartContextValue>(() => {
    const itemCount = lines.reduce((total, line) => total + line.quantity, 0);
    const subtotal = lines.reduce(
      (total, line) => total + line.product.price * line.quantity,
      0,
    );
    return {
      lines,
      itemCount,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      addItem,
      setQuantity,
      removeItem,
    };
  }, [lines, isOpen, openCart, closeCart, addItem, setQuantity, removeItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart doit être utilisé sous <CartProvider>.');
  }
  return context;
}
