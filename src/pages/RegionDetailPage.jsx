import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getRegionById } from '../utils/regionData';
import { getPokemonByIds } from '../services/pokeapi';
import PokemonCard from '../components/pokemon/PokemonCard';

export default function RegionDetailPage() {
  const { id } = useParams();
  const region = getRegionById(id);
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!region) return;
    setLoading(true);
    const [start, end] = region.range;
    const ids = Array.from({ length: end - start + 1 }, (_, i) => start + i);
    
    // In a real app, you might want to paginate this too, but for a region list
    // where they specifically clicked to see it, loading them together (or in chunks) is okay.
    getPokemonByIds(ids).then(res => {
      setPokemon(res);
      setLoading(false);
    });
  }, [id, region]);

  if (!region) return <div>Região não encontrada.</div>;

  return (
    <div className="region-detail">
      <div style={{ padding: '32px 0' }}>
        <h1 className="section-title" style={{ fontSize: '32px', marginBottom: '8px' }}>Pokémon de {region.name}</h1>
        <p style={{ color: 'var(--text-muted)' }}>{region.generation} • {region.range[1] - region.range[0] + 1} espécies encontradas.</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '100px' }}>Carregando Pokémon da região...</div>
      ) : (
        <div className="pokemon-grid">
          {pokemon.map(p => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
        </div>
      )}
    </div>
  );
}
