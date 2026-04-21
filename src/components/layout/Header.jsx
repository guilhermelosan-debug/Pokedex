import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllPokemonNames } from '../../services/pokeapi';

export default function Header() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [allNames, setAllNames] = useState([]);
  const headerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    getAllPokemonNames().then(setAllNames);
  }, []);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }
    const filtered = allNames
      .filter(p => p.name.includes(query.toLowerCase()) || String(p.id).includes(query))
      .slice(0, 10);
    setResults(filtered);
  }, [query, allNames]);

  useEffect(() => {
    const handler = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const handleSelect = (id) => {
    navigate(`/pokemon/${id}`);
    setQuery('');
    setShowDropdown(false);
  };

  return (
    <header className="header" ref={headerRef}>
      <div className="search-container">
        <div className="search-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </div>
        <input 
          type="text" 
          className="search-bar" 
          placeholder="Procurar Pokémon (nome ou nº)..." 
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
        />
        
        {showDropdown && results.length > 0 && (
          <div className="search-dropdown">
            {results.map(p => (
              <div key={p.id} className="dropdown-item" onClick={() => handleSelect(p.id)}>
                <span className="item-id">Nº{String(p.id).padStart(3, '0')}</span>
                <span className="item-name">{p.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
