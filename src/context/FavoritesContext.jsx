import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getFavorites, saveFavorites } from '../services/firebase';
import { useAuth } from './AuthContext';

const Ctx = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!user) { setFavorites([]); return; }
    getFavorites(user.uid).then(setFavorites).catch(() => setFavorites([]));
  }, [user]);

  const toggleFavorite = useCallback(async (pokemonId) => {
    if (!user) return;
    const id = Number(pokemonId);
    const next = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    setFavorites(next);
    await saveFavorites(user.uid, next).catch(console.error);
  }, [user, favorites]);

  const isFavorite = useCallback((id) => favorites.includes(Number(id)), [favorites]);

  return (
    <Ctx.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </Ctx.Provider>
  );
}

export const useFavorites = () => useContext(Ctx);
