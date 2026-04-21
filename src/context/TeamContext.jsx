import { createContext, useContext, useState, useEffect } from 'react';

const TeamCtx = createContext(null);

export function TeamProvider({ children }) {
  const [team, setTeam] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pkdx_team') || '[]'); }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('pkdx_team', JSON.stringify(team));
  }, [team]);

  const addToTeam = (pokemonId) => {
    const id = Number(pokemonId);
    if (team.length >= 6 || team.includes(id)) return;
    setTeam(prev => [...prev, id]);
  };

  const removeFromTeam = (pokemonId) => {
    setTeam(prev => prev.filter(id => id !== Number(pokemonId)));
  };

  const isInTeam = (pokemonId) => team.includes(Number(pokemonId));

  return (
    <TeamCtx.Provider value={{ team, addToTeam, removeFromTeam, isInTeam }}>
      {children}
    </TeamCtx.Provider>
  );
}

export const useTeam = () => useContext(TeamCtx);
