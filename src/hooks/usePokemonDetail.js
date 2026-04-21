import { useState, useEffect } from 'react';
import { getPokemon, getPokemonSpecies, getEvolutionChain, getTypeEffectiveness } from '../services/pokeapi';

export function usePokemonDetail(idOrName) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!idOrName) return;
    
    setLoading(true);
    setError(null);

    async function fetchAll() {
      try {
        const pokemon = await getPokemon(idOrName);
        const species = await getPokemonSpecies(pokemon.id);
        
        let evolution = null;
        if (species.evolution_chain?.url) {
          evolution = await getEvolutionChain(species.evolution_chain.url);
        }

        const types = pokemon.types.map(t => t.type.name);
        const effectiveness = await getTypeEffectiveness(types);

        setData({
          pokemon,
          species,
          evolution,
          effectiveness
        });
      } catch (err) {
        console.error('Error fetching pokemon detail:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, [idOrName]);

  return { data, loading, error };
}
