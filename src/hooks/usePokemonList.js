import { useState, useEffect, useCallback } from 'react';
import { getPokemonList, getPokemon } from '../services/pokeapi';

export function usePokemonList(limit = 20) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const fetchBatch = useCallback(async (off) => {
    setLoading(true);
    try {
      const data = await getPokemonList(off, limit);
      const detailed = await Promise.all(
        data.results.map(p => getPokemon(p.name).catch(() => null))
      );
      const valid = detailed.filter(Boolean);
      
      setPokemon(prev => off === 0 ? valid : [...prev, ...valid]);
      setHasMore(data.next !== null);
    } catch (error) {
      console.error('Failed to fetch pokemon list:', error);
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchBatch(0);
  }, [fetchBatch]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextOffset = offset + limit;
      setOffset(nextOffset);
      fetchBatch(nextOffset);
    }
  }, [loading, hasMore, offset, limit, fetchBatch]);

  return { pokemon, loading, hasMore, loadMore };
}
