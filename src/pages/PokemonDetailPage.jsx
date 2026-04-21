import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { usePokemonDetail }  from '../hooks/usePokemonDetail';
import { getPokemonImageUrl } from '../services/pokeapi';
import { getCompetitiveData } from '../services/smogon';
import { getTypeColor, getTypeName } from '../utils/typeColors.jsx';
import { useFavorites } from '../context/FavoritesContext';
import { useTeam }      from '../context/TeamContext';
import TypeBadge from '../components/pokemon/TypeBadge';

const fmtId   = (n) => `#${String(n).padStart(3, '0')}`;
const fmtName = (s) => s.replace(/-/g, ' ');
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const STAT_LABELS = {
  hp: 'HP', attack: 'ATK', defense: 'DEF',
  'special-attack': 'SpA', 'special-defense': 'SpD', speed: 'SPE',
};

/* Bar color by value */
const statColor = (v) =>
  v >= 120 ? '#16a34a' : v >= 90 ? '#65a30d' : v >= 60 ? '#eab308' : v >= 40 ? '#f97316' : '#ef4444';

/* Usage bar component */
function UsageBar({ usage, color = 'var(--color-brand)' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s3)' }}>
      <div style={{ flex: 1, height: 6, background: 'var(--color-border)', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ width: `${Math.min(usage, 100)}%`, height: '100%', background: color, borderRadius: 99, transition: 'width .8s cubic-bezier(.4,0,.2,1)' }} />
      </div>
      <span style={{ minWidth: 42, textAlign: 'right', fontSize: 'var(--text-xs)', fontWeight: 'var(--fw-bold)', color: 'var(--color-text-3)' }}>
        {usage}%
      </span>
    </div>
  );
}

export default function PokemonDetailPage() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const { data, loading, error } = usePokemonDetail(id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInTeam, addToTeam }        = useTeam();

  const [compData, setCompData]        = useState(null);
  const [compLoading, setCompLoading]  = useState(true);

  /* Fetch Smogon competitive data */
  useEffect(() => {
    if (!data?.pokemon) return;
    setCompLoading(true);
    getCompetitiveData(data.pokemon.name)
      .then(d => { setCompData(d); setCompLoading(false); })
      .catch(() => setCompLoading(false));
  }, [data?.pokemon?.name]); // eslint-disable-line

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70vh', gap: 'var(--s3)' }}>
      <div className="skeleton" style={{ width: 200, height: 200, borderRadius: '50%' }} />
      <div className="skeleton" style={{ width: 160, height: 28, marginTop: 8 }} />
      <div className="skeleton" style={{ width: 240, height: 16 }} />
    </div>
  );
  if (error) return (
    <div style={{ textAlign: 'center', padding: 'var(--s16) var(--s5)', color: 'var(--color-text-3)' }}>
      <p style={{ fontSize: 52, marginBottom: 'var(--s3)' }}>?</p>
      <p style={{ fontWeight: 700 }}>Pokémon não encontrado</p>
    </div>
  );

  const { pokemon, species, effectiveness } = data;
  const primaryType = pokemon.types[0].type.name;
  const { bg: heroColor, main: accentColor } = getTypeColor(primaryType);
  const fav    = isFavorite(pokemon.id);
  const inTeam = isInTeam(pokemon.id);

  const flavor = species.flavor_text_entries
    .find(e => e.language.name === 'en')?.flavor_text.replace(/\f|\n/g, ' ') || '';

  /* Fallback competitive data (from PokéAPI) when no Smogon data */
  const fallbackMoves = pokemon.moves.slice(0, 8).map(m => ({
    name: fmtName(m.move.name),
    usage: null,
  }));
  const fallbackItems = ['Life Orb','Choice Scarf','Focus Sash','Leftovers','Assault Vest','Choice Specs']
    .slice(0, 4).map(name => ({ name, usage: null }));

  const moves    = compData?.moves    || fallbackMoves;
  const items    = compData?.items    || fallbackItems;
  const compAbilities = compData?.abilities || null;

  return (
    <div className="detail-page">

      {/* ── Hero ── */}
      <div className="detail-hero" style={{ background: heroColor }}>

        <button className="detail-back-btn" onClick={() => navigate(-1)} aria-label="Voltar">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Top-right action buttons */}
        <div style={{ position: 'absolute', top: 'var(--s5)', right: 'var(--s5)', display: 'flex', gap: 'var(--s2)' }}>
          {/* Add to team */}
          <button
            onClick={() => addToTeam(pokemon.id)}
            style={{
              width: 40, height: 40, borderRadius: '50%',
              background: inTeam ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.2)',
              border: 'none', cursor: inTeam ? 'default' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: inTeam ? accentColor : 'white',
              backdropFilter: 'blur(6px)',
            }}
            aria-label="Adicionar ao time"
            title={inTeam ? 'No time' : 'Adicionar ao time'}
          >
            {inTeam ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
            )}
          </button>

          {/* Favorite */}
          <button
            onClick={() => toggleFavorite(pokemon.id)}
            style={{
              width: 40, height: 40, borderRadius: '50%',
              background: fav ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.2)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: fav ? '#FF3B3B' : 'white',
              backdropFilter: 'blur(6px)',
              transition: 'all var(--t-fast)',
            }}
            aria-label="Favoritar"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>

        <img
          src={getPokemonImageUrl(pokemon.id)}
          alt={pokemon.name}
          className="detail-hero-sprite"
          draggable={false}
        />
      </div>

      {/* ── Body ── */}
      <div className="detail-body page">

        {/* Identity */}
        <div className="detail-identity">
          <span className="detail-num" style={{ color: accentColor }}>{fmtId(pokemon.id)}</span>
          <h1 className="detail-name">{fmtName(pokemon.name)}</h1>
          <div className="detail-types">
            {pokemon.types.map(t => <TypeBadge key={t.type.name} type={t.type.name} />)}
          </div>
        </div>

        {flavor && <p className="detail-flavor">{flavor}</p>}

        {/* ── Quick key stats ── */}
        <div className="comp-section" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 'var(--s3)', textAlign: 'center', marginBottom: 'var(--s3)' }}>
          {['hp','speed','attack'].map(key => {
            const s = pokemon.stats.find(x => x.stat.name === key);
            return s ? (
              <div key={key}>
                <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--fw-bold)', color: 'var(--color-text-3)', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 2 }}>
                  {STAT_LABELS[key]}
                </div>
                <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--fw-black)', color: accentColor }}>{s.base_stat}</div>
              </div>
            ) : null;
          })}
        </div>

        {/* ── Abilities ── */}
        <div className="comp-section">
          <p className="comp-section-title">Abilities</p>
          {compAbilities ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s2)' }}>
              {compAbilities.map(a => (
                <div key={a.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 'var(--fw-semibold)', textTransform: 'capitalize', fontSize: 'var(--text-sm)' }}>
                      {a.name}
                      {pokemon.abilities.find(x => fmtName(x.ability.name) === a.name && x.is_hidden) && (
                        <span className="ability-hidden-tag" style={{ marginLeft: 6 }}>HA</span>
                      )}
                    </span>
                  </div>
                  <UsageBar usage={a.usage} color={accentColor} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s2)' }}>
              {pokemon.abilities.map(a => (
                <span className="ability-pill" key={a.ability.name}>
                  {fmtName(a.ability.name)}
                  {a.is_hidden && <span className="ability-hidden-tag">HA</span>}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ── Type Matchup ── */}
        <div className="comp-section">
          <p className="comp-section-title">Type Matchup</p>

          {effectiveness.weaknesses.length > 0 && (
            <div className="matchup-row">
              <span className="matchup-label" style={{ color: '#EA4335', minWidth: 44 }}>WEAK</span>
              <div className="matchup-types">
                {effectiveness.weaknesses.map(w => (
                  <span key={w.type} style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                    <TypeBadge type={w.type} />
                    <span style={{ fontSize: 11, fontWeight: 900, color: 'var(--color-text-3)' }}>×{w.m}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {effectiveness.resistances.length > 0 && (
            <div className="matchup-row">
              <span className="matchup-label" style={{ color: '#34A853', minWidth: 44 }}>RES</span>
              <div className="matchup-types">
                {effectiveness.resistances.map(r => (
                  <span key={r.type} style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                    <TypeBadge type={r.type} />
                    <span style={{ fontSize: 11, fontWeight: 900, color: 'var(--color-text-3)' }}>×{r.m}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {effectiveness.immunities?.length > 0 && (
            <div className="matchup-row">
              <span className="matchup-label" style={{ color: 'var(--color-text)', minWidth: 44 }}>IMM</span>
              <div className="matchup-types">
                {effectiveness.immunities.map(i => <TypeBadge key={i.type} type={i.type} />)}
              </div>
            </div>
          )}
        </div>

        {/* ── Competitive Moves ── */}
        <div className="comp-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--s4)' }}>
            <p className="comp-section-title" style={{ marginBottom: 0 }}>Moves</p>
            {compData && (
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-3)', fontWeight: 'var(--fw-semibold)' }}>
                {compData.source}
              </span>
            )}
          </div>

          {compData ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s3)' }}>
              {moves.map(m => (
                <div key={m.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 'var(--fw-semibold)', textTransform: 'capitalize', fontSize: 'var(--text-sm)' }}>{m.name}</span>
                  </div>
                  <UsageBar usage={m.usage} color={accentColor} />
                </div>
              ))}
            </div>
          ) : compLoading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s2)' }}>
              {[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: 32, borderRadius: 'var(--r-sm)' }} />)}
            </div>
          ) : (
            <div className="move-grid">
              {fallbackMoves.map(m => <span className="move-pill" key={m.name}>{m.name}</span>)}
            </div>
          )}
        </div>

        {/* ── Hold Items ── */}
        <div className="comp-section">
          <p className="comp-section-title">Common Hold Items</p>
          {compData ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s3)' }}>
              {items.map(item => (
                <div key={item.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--text-sm)' }}>{item.name}</span>
                  </div>
                  <UsageBar usage={item.usage} color={accentColor} />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s2)' }}>
              {fallbackItems.map(item => <span className="item-chip" key={item.name}>{item.name}</span>)}
            </div>
          )}
        </div>

        {/* ── Base Stats (compact) ── */}
        <div className="comp-section">
          <p className="comp-section-title">Base Stats</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s2)' }}>
            {pokemon.stats.map(s => (
              <div key={s.stat.name} style={{ display: 'flex', alignItems: 'center', gap: 'var(--s3)' }}>
                <span style={{ minWidth: 36, fontSize: 'var(--text-xs)', fontWeight: 'var(--fw-bold)', color: 'var(--color-text-3)', letterSpacing: '.5px' }}>
                  {STAT_LABELS[s.stat.name] || s.stat.name.toUpperCase()}
                </span>
                <span style={{ minWidth: 34, textAlign: 'right', fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-bold)', color: statColor(s.base_stat) }}>
                  {s.base_stat}
                </span>
                <div style={{ flex: 1, height: 6, background: 'var(--color-border)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: `${(s.base_stat / 255) * 100}%`, height: '100%', background: statColor(s.base_stat), borderRadius: 99, transition: 'width .9s cubic-bezier(.4,0,.2,1)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
