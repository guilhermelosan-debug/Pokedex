import { useState, useMemo } from 'react';
import { usePokemonList } from '../hooks/usePokemonList';
import PokemonCard from '../components/pokemon/PokemonCard';
import FilterBar from '../components/ui/FilterBar';

export default function PokedexPage() {
  const { pokemon, loading, hasMore, loadMore } = usePokemonList(50);
  const [selectedType,  setSelectedType]  = useState('');
  const [selectedOrder, setSelectedOrder] = useState('num-asc');

  const filtered = useMemo(() => {
    let list = [...pokemon];
    if (selectedType) {
      list = list.filter(p => p.types.some(t => t.type.name === selectedType));
    }
    list.sort((a, b) => {
      switch (selectedOrder) {
        case 'num-desc': return b.id - a.id;
        case 'abc-asc':  return a.name.localeCompare(b.name);
        case 'abc-desc': return b.name.localeCompare(a.name);
        default:         return a.id - b.id;
      }
    });
    return list;
  }, [pokemon, selectedType, selectedOrder]);

  return (
    <div className="page">
      <FilterBar
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedOrder={selectedOrder}
        onOrderChange={setSelectedOrder}
      />

      <div className="pokemon-list">
        {filtered.map(p => <PokemonCard key={p.id} pokemon={p} />)}
      </div>

      {loading && (
        <div className="pokemon-list" style={{ paddingTop: 0 }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 108, borderRadius: 'var(--r-lg)' }} />
          ))}
        </div>
      )}

      {hasMore && !loading && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--s8)' }}>
          <button className="btn btn-primary" onClick={loadMore}>Carregar Mais</button>
        </div>
      )}
    </div>
  );
}
