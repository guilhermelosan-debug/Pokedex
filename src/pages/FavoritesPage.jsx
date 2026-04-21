import { useState, useEffect } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { getPokemonByIds } from '../services/pokeapi';
import PokemonCard from '../components/pokemon/PokemonCard';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (favorites.length === 0) {
      setPokemon([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    getPokemonByIds(favorites).then(res => {
      setPokemon(res);
      setLoading(false);
    });
  }, [favorites]);

  return (
    <div className="favorites-page">
      <div style={{ padding: '32px 0' }}>
        <h1 className="section-title" style={{ fontSize: '32px', marginBottom: '8px' }}>Meus Favoritos</h1>
        <p style={{ color: 'var(--text-muted)' }}>Você favoritou {favorites.length} Pokémon.</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '100px' }}>Carregando seus favoritos...</div>
      ) : pokemon.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '100px', background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>❤️</div>
          <p style={{ fontWeight: '600', color: 'var(--text-muted)' }}>Você ainda não favoritou nenhum Pokémon.</p>
        </div>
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
