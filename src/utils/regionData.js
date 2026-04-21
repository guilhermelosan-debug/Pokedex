export const REGIONS = [
  { id: 'kanto',  name: 'Kanto',  generation: '1ª Geração', genId: 1, range: [1,   151], starters: [1,4,7],     gradient: 'linear-gradient(135deg,#b91c1c,#ef4444,#fca5a5)', color: '#ef4444' },
  { id: 'johto',  name: 'Johto',  generation: '2ª Geração', genId: 2, range: [152, 251], starters: [152,155,158],gradient: 'linear-gradient(135deg,#1d4ed8,#6366f1,#a5b4fc)', color: '#6366f1' },
  { id: 'hoenn',  name: 'Hoenn',  generation: '3ª Geração', genId: 3, range: [252, 386], starters: [252,255,258],gradient: 'linear-gradient(135deg,#0369a1,#06b6d4,#67e8f9)', color: '#06b6d4' },
  { id: 'sinnoh', name: 'Sinnoh', generation: '4ª Geração', genId: 4, range: [387, 493], starters: [387,390,393],gradient: 'linear-gradient(135deg,#7c3aed,#a855f7,#d8b4fe)', color: '#a855f7' },
  { id: 'unova',  name: 'Unova',  generation: '5ª Geração', genId: 5, range: [494, 649], starters: [495,498,501],gradient: 'linear-gradient(135deg,#1f2937,#374151,#9ca3af)', color: '#9ca3af' },
  { id: 'kalos',  name: 'Kalos',  generation: '6ª Geração', genId: 6, range: [650, 721], starters: [650,653,656],gradient: 'linear-gradient(135deg,#b45309,#f59e0b,#fde68a)', color: '#f59e0b' },
  { id: 'alola',  name: 'Alola',  generation: '7ª Geração', genId: 7, range: [722, 809], starters: [722,725,728],gradient: 'linear-gradient(135deg,#065f46,#10b981,#6ee7b7)', color: '#10b981' },
  { id: 'galar',  name: 'Galar',  generation: '8ª Geração', genId: 8, range: [810, 905], starters: [810,813,816],gradient: 'linear-gradient(135deg,#0c4a6e,#0284c7,#7dd3fc)', color: '#0284c7' },
  { id: 'paldea', name: 'Paldea', generation: '9ª Geração', genId: 9, range: [906,1025], starters: [906,909,912],gradient: 'linear-gradient(135deg,#9d174d,#ec4899,#fbcfe8)', color: '#ec4899' },
];

export const getRegionById      = (id) => REGIONS.find(r => r.id === id);
export const getRegionByPokemonId = (id) => REGIONS.find(r => id >= r.range[0] && id <= r.range[1]);
