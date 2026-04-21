const BASE = 'https://pokeapi.co/api/v2';

async function cached(url) {
  try {
    const hit = sessionStorage.getItem(url);
    if (hit) return JSON.parse(hit);
  } catch {}
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const data = await res.json();
  try { sessionStorage.setItem(url, JSON.stringify(data)); } catch {}
  return data;
}

export const getPokemon         = (id)   => cached(`${BASE}/pokemon/${id}`);
export const getPokemonSpecies  = (id)   => cached(`${BASE}/pokemon-species/${id}`);
export const getEvolutionChain  = (url)  => cached(url);
export const getTypeData        = (name) => cached(`${BASE}/type/${name}`);
export const getPokemonList     = (off=0,lim=20) => cached(`${BASE}/pokemon?offset=${off}&limit=${lim}`);

export function getPokemonImageUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

let _allNames = null;
export async function getAllPokemonNames() {
  if (_allNames) return _allNames;
  const key = 'pkdx_names';
  try {
    const c = sessionStorage.getItem(key);
    if (c) { _allNames = JSON.parse(c); return _allNames; }
  } catch {}
  const data = await cached(`${BASE}/pokemon?limit=1025`);
  _allNames = data.results.map((p, i) => ({ name: p.name, id: i + 1 }));
  try { sessionStorage.setItem(key, JSON.stringify(_allNames)); } catch {}
  return _allNames;
}

export async function getPokemonByIds(ids) {
  const results = await Promise.all(ids.map(id => getPokemon(id).catch(() => null)));
  return results.filter(Boolean);
}

export async function getTypeEffectiveness(types) {
  const typeDataArr = await Promise.all(types.map(getTypeData));
  const mult = {};
  for (const td of typeDataArr) {
    const { damage_relations: dr } = td;
    dr.double_damage_from.forEach(t => { mult[t.name] = (mult[t.name] || 1) * 2; });
    dr.half_damage_from.forEach(t =>   { mult[t.name] = (mult[t.name] || 1) * 0.5; });
    dr.no_damage_from.forEach(t =>     { mult[t.name] = (mult[t.name] || 1) * 0; });
  }
  const weaknesses  = [], resistances = [], immunities = [];
  Object.entries(mult).forEach(([type, m]) => {
    if (m === 0)   immunities.push({ type, m });
    else if (m >= 2) weaknesses.push({ type, m });
    else if (m < 1)  resistances.push({ type, m });
  });
  return {
    weaknesses:  weaknesses.sort((a,b) => b.m - a.m),
    resistances: resistances.sort((a,b) => a.m - b.m),
    immunities,
  };
}
