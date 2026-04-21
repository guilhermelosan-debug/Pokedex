import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTeam } from '../context/TeamContext';
import { getPokemon, getPokemonImageUrl } from '../services/pokeapi';
import { getTypeColor } from '../utils/typeColors.jsx';
import TypeBadge from '../components/pokemon/TypeBadge';

const EMPTY_SLOTS = 6;

function EmptySlot({ label, onAdd }) {
  return (
    <div
      onClick={onAdd}
      style={{
        aspectRatio: '1/1.1',
        borderRadius: 20,
        border: '2px dashed var(--color-border)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 6, cursor: 'pointer', color: 'var(--color-text-3)',
        transition: 'border-color var(--t-fast), color var(--t-fast)',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-brand)'; e.currentTarget.style.color = 'var(--color-brand)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-3)'; }}
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 5v14M5 12h14" />
      </svg>
      <span style={{ fontSize: 11, fontWeight: 700 }}>Adicionar</span>
    </div>
  );
}

export default function TeamPage() {
  const { team, removeFromTeam } = useTeam();
  const navigate = useNavigate();
  const [mode, setMode] = useState('doubles'); // 'singles' | 'doubles'
  const [drafted, setDrafted] = useState([]);
  const [teamData, setTeamData] = useState({});

  const maxDraft = mode === 'singles' ? 3 : 4;

  /* Fetch all team Pokémon data */
  useEffect(() => {
    team.forEach(id => {
      if (!teamData[id]) {
        getPokemon(id).then(p => setTeamData(prev => ({ ...prev, [id]: p }))).catch(() => {});
      }
    });
  }, [team]); // eslint-disable-line

  const toggleDraft = (id) => {
    if (drafted.includes(id)) {
      setDrafted(prev => prev.filter(d => d !== id));
    } else if (drafted.length < maxDraft) {
      setDrafted(prev => [...prev, id]);
    }
  };

  const slots = Array.from({ length: EMPTY_SLOTS }, (_, i) => {
    const id = team[i];
    const data = id ? teamData[id] : null;
    const isDrafted = id ? drafted.includes(id) : false;
    const draftNum = isDrafted ? drafted.indexOf(id) + 1 : 0;
    return { id, data, isDrafted, draftNum };
  });

  const draftLabel = mode === 'singles' ? 'Singles · Trazer 3' : 'Doubles · Trazer 4';

  return (
    <div className="page" style={{ paddingTop: 'var(--s6)' }}>

      {/* Header */}
      <div style={{ marginBottom: 'var(--s5)' }}>
        <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--fw-black)', marginBottom: 'var(--s1)' }}>
          Meu Time
        </h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-2)' }}>
          {team.length}/6 Pokémon &mdash; {drafted.length}/{maxDraft} selecionados para a batalha
        </p>
      </div>

      {/* Mode toggle */}
      <div style={{ display: 'flex', gap: 'var(--s2)', marginBottom: 'var(--s5)' }}>
        {['singles', 'doubles'].map(m => (
          <button
            key={m}
            onClick={() => { setMode(m); setDrafted([]); }}
            style={{
              padding: 'var(--s2) var(--s5)',
              borderRadius: 'var(--r-full)',
              border: 'none', cursor: 'pointer',
              fontWeight: 'var(--fw-bold)',
              fontSize: 'var(--text-sm)',
              fontFamily: 'var(--font)',
              background: mode === m ? 'var(--color-text)' : 'var(--color-surface)',
              color: mode === m ? 'white' : 'var(--color-text-2)',
              border: `1px solid ${mode === m ? 'transparent' : 'var(--color-border)'}`,
              transition: 'all var(--t-fast)',
            }}
          >
            {m === 'singles' ? 'Singles (3)' : 'Doubles (4)'}
          </button>
        ))}
      </div>

      {/* Team prompt */}
      {team.length > 0 && (
        <div style={{ background: 'var(--color-surface)', borderRadius: 'var(--r-md)', padding: 'var(--s3) var(--s4)', marginBottom: 'var(--s4)', border: '1px solid var(--color-border)', fontSize: 'var(--text-sm)', color: 'var(--color-text-2)' }}>
          Toque em um Pokémon para marcá-lo como <strong>draft</strong> ({draftLabel})
        </div>
      )}

      {/* 2x3 Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--s3)', marginBottom: 'var(--s6)' }}>
        {slots.map((slot, i) => {
          if (!slot.id || !slot.data) {
            return <EmptySlot key={i} onAdd={() => navigate('/')} />;
          }
          const primaryType = slot.data.types[0].type.name;
          const { bg } = getTypeColor(primaryType);
          return (
            <div
              key={slot.id}
              onClick={() => toggleDraft(slot.id)}
              style={{
                aspectRatio: '1/1.1',
                borderRadius: 20,
                background: slot.isDrafted ? bg : 'var(--color-surface)',
                border: `2px solid ${slot.isDrafted ? bg : 'var(--color-border)'}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: 4, cursor: 'pointer', position: 'relative',
                transition: 'all var(--t-base)', overflow: 'hidden',
              }}
            >
              {/* Draft number badge */}
              {slot.isDrafted && (
                <div style={{
                  position: 'absolute', top: 8, left: 8,
                  background: 'rgba(0,0,0,0.35)', color: 'white',
                  borderRadius: '50%', width: 22, height: 22,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 900,
                }}>
                  {slot.draftNum}
                </div>
              )}

              {/* Remove button */}
              <button
                onClick={e => { e.stopPropagation(); removeFromTeam(slot.id); setDrafted(d => d.filter(x => x !== slot.id)); }}
                style={{
                  position: 'absolute', top: 6, right: 6,
                  background: 'rgba(0,0,0,0.2)', color: 'white', border: 'none',
                  borderRadius: '50%', width: 20, height: 20, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 700, lineHeight: 1,
                }}
                aria-label="Remover do time"
              >
                ×
              </button>

              <img
                src={getPokemonImageUrl(slot.id)}
                alt={slot.data.name}
                style={{
                  width: '65%', height: 'auto', objectFit: 'contain',
                  filter: slot.isDrafted ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))' : 'none',
                }}
              />

              <span style={{
                fontSize: 11, fontWeight: 800, textTransform: 'capitalize',
                color: slot.isDrafted ? 'white' : 'var(--color-text)',
                textAlign: 'center', paddingBottom: 2,
              }}>
                {slot.data.name}
              </span>

              <div style={{ display: 'flex', gap: 3 }}>
                {slot.data.types.map(t => (
                  <TypeBadge key={t.type.name} type={t.type.name} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {team.length === 0 && (
        <div style={{ textAlign: 'center', padding: 'var(--s12) 0', color: 'var(--color-text-3)' }}>
          <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="1.2" style={{ margin: '0 auto var(--s4)' }}>
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <p style={{ fontWeight: 700, marginBottom: 4 }}>Seu time está vazio</p>
          <p style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--s5)' }}>
            Adicione Pokémon clicando no <strong>+</strong> em cada card da Pokédex
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Ir para a Pokédex
          </button>
        </div>
      )}

    </div>
  );
}
