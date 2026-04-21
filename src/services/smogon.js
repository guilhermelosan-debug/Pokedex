// Uses the Vite dev proxy (/smogon-stats → https://www.smogon.com/stats)
// This avoids CORS issues when fetching from the browser.
const BASE = '/smogon-stats';

// Try formats from most recent → oldest
const FORMATS = [
  '2025-02/moveset/gen9vgc2025regi',
  '2025-01/moveset/gen9vgc2025regi',
  '2024-12/moveset/gen9vgc2024regh',
  '2024-11/moveset/gen9vgc2024regg',
  '2024-10/moveset/gen9vgc2024regf',
];

const _cache = new Map();

async function fetchFormat(path) {
  if (_cache.has(path)) return _cache.get(path);
  try {
    const res = await fetch(`${BASE}/${path}.json`);
    if (!res.ok) return null;
    const json = await res.json();
    const data = json.data || {};
    _cache.set(path, data);
    return data;
  } catch {
    return null;
  }
}

// Convert PokéAPI lowercase name to Smogon title-case name
// e.g. "mr-mime" → "Mr. Mime", "flutter-mane" → "Flutter Mane"
function toSmogonName(name) {
  const SPECIALS = {
    'mr-mime': 'Mr. Mime', 'mr-rime': 'Mr. Rime', 'mime-jr': 'Mime Jr.',
    'nidoran-f': 'Nidoran-F', 'nidoran-m': 'Nidoran-M',
    'ho-oh': 'Ho-Oh', 'porygon-z': 'Porygon-Z', 'type-null': 'Type: Null',
    'jangmo-o': 'Jangmo-o', 'hakamo-o': 'Hakamo-o', 'kommo-o': 'Kommo-o',
    'tapu-koko':'Tapu Koko','tapu-lele':'Tapu Lele','tapu-bulu':'Tapu Bulu','tapu-fini':'Tapu Fini',
  };
  if (SPECIALS[name]) return SPECIALS[name];
  return name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

export async function getCompetitiveData(pokeName) {
  const smogonName = toSmogonName(pokeName);

  for (const fmt of FORMATS) {
    const data = await fetchFormat(fmt);
    if (!data) continue;

    // Try exact name then common form suffixes
    const entry = data[smogonName]
      || data[smogonName + '-Teal-Mask']
      || data[smogonName + '-Indigo-Disk']
      || data[smogonName + '-Apex'];

    if (!entry) continue;

    const fmt_label =
      fmt.includes('regi') ? 'VGC 2025 Reg I' :
      fmt.includes('regh') ? 'VGC 2024 Reg H' :
      fmt.includes('regg') ? 'VGC 2024 Reg G' : 'VGC Competitive';

    const top = (obj, n = 8) =>
      Object.entries(obj || {})
        .sort(([, a], [, b]) => b - a)
        .slice(0, n)
        .map(([name, usage]) => ({
          name: name.toLowerCase().replace(/-/g, ' '),
          usage: Math.round(usage * 10) / 10,
        }));

    return {
      source: fmt_label,
      moves:     top(entry.Moves, 8),
      abilities: top(entry.Abilities, 4),
      items:     top(entry.Items, 6),
    };
  }

  return null; // no VGC data found for this Pokémon
}
