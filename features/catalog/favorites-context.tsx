'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface FavoritesContextValue {
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  count: number;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

/**
 * Favoris de la session. Comme le panier, rien n'est persisté ni envoyé : l'état vit
 * au-dessus de la grille pour survivre à un tri, à un filtre ou à un changement de page.
 */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  const toggleFavorite = useCallback((id: string) => {
    setIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }, []);

  const value = useMemo<FavoritesContextValue>(
    () => ({
      isFavorite: (id: string) => ids.includes(id),
      toggleFavorite,
      count: ids.length,
    }),
    [ids, toggleFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites doit être utilisé sous <FavoritesProvider>.');
  }
  return context;
}
