import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import { useTeam } from '../../context/TeamContext';
import { getPokemonImageUrl } from '../../services/pokeapi';
import { getTypeColor } from '../../utils/typeColors.jsx';
import TypeBadge from './TypeBadge';

const SWIPE_THRESHOLD = 65;
const SWIPE_MAX = 90;

export default function PokemonCard({ pokemon }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInTeam, addToTeam } = useTeam();
  const fav    = isFavorite(pokemon.id);
  const inTeam = isInTeam(pokemon.id);

  const [swipeX, setSwipeX] = useState(0);
  const startXRef = useRef(0);
  const dragging  = useRef(false);
  const fired     = useRef(false);

  const primaryType     = pokemon.types[0].type.name;
  const { bg: bgColor } = getTypeColor(primaryType);
  const formatId = (n) => `Nº${String(n).padStart(3, '0')}`;

  /* ── Swipe to fav ── */
  const onTouchStart = useCallback((e) => {
    startXRef.current = e.touches[0].clientX;
    dragging.current  = true;
    fired.current     = false;
  }, []);

  const onTouchMove = useCallback((e) => {
    if (!dragging.current) return;
    const dx = e.touches[0].clientX - startXRef.current;
    if (dx > 0) setSwipeX(Math.min(dx, SWIPE_MAX));
  }, []);

  const onTouchEnd = useCallback(() => {
    dragging.current = false;
    if (swipeX >= SWIPE_THRESHOLD && !fired.current) {
      fired.current = true;
      toggleFavorite(pokemon.id);
    }
    setSwipeX(0);
  }, [swipeX, pokemon.id, toggleFavorite]);

  const handleClick = useCallback(() => {
    if (swipeX > 4) return;
    navigate(`/pokemon/${pokemon.id}`);
  }, [navigate, pokemon.id, swipeX]);

  const handleFav = useCallback((e) => {
    e.stopPropagation();
    toggleFavorite(pokemon.id);
  }, [pokemon.id, toggleFavorite]);

  const handleAddTeam = useCallback((e) => {
    e.stopPropagation();
    addToTeam(pokemon.id);
  }, [pokemon.id, addToTeam]);

  const swipeProgress = Math.min(swipeX / SWIPE_THRESHOLD, 1);

  return (
    <div className="poke-card-wrap">
      {/* Swipe reveal layer */}
      <div className="poke-swipe-bg" style={{ opacity: swipeProgress }} aria-hidden>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>

      {/* Card */}
      <div
        className="poke-card"
        style={{ transform: `translateX(${swipeX}px)` }}
        onClick={handleClick}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        role="button"
        tabIndex={0}
      >
        {/* LEFT: info */}
        <div className="poke-card-left">
          {/* Row: number + fav + add-to-team */}
          <div className="poke-card-meta">
            <span className="poke-num">{formatId(pokemon.id)}</span>

            {/* Heart */}
            <button
              className={`poke-fav-btn${fav ? ' is-fav' : ''}`}
              onClick={handleFav}
              aria-label={fav ? 'Remover favorito' : 'Favoritar'}
            >
              <svg viewBox="0 0 24 24" width="16" height="16"
                fill={fav ? 'currentColor' : 'none'}
                stroke="currentColor" strokeWidth="2.2">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>

            {/* + Team */}
            <button
              className={`poke-fav-btn${inTeam ? ' is-team' : ''}`}
              onClick={handleAddTeam}
              aria-label={inTeam ? 'No time' : 'Adicionar ao time'}
              title={inTeam ? 'Já no time' : 'Adicionar ao time'}
            >
              {inTeam ? (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              )}
            </button>
          </div>

          <h3 className="poke-name">{pokemon.name}</h3>

          <div className="poke-types">
            {pokemon.types.map(t => (
              <TypeBadge key={t.type.name} type={t.type.name} />
            ))}
          </div>
        </div>

        {/* RIGHT: sprite */}
        <div className="poke-card-right" style={{ background: bgColor }}>
          <img
            src={getPokemonImageUrl(pokemon.id)}
            alt={pokemon.name}
            className="poke-sprite"
            loading="lazy"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
