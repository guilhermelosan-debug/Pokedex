/* ── Pokémon sem ícones — só cor + texto ── */
export const TYPE_COLORS = {
  normal:   { main: '#9099A1', bg: '#9099A1' },
  fire:     { main: '#FF9741', bg: '#FF9741' },
  water:    { main: '#4D90D5', bg: '#4D90D5' },
  grass:    { main: '#38BF4B', bg: '#38BF4B' },
  electric: { main: '#F4D23C', bg: '#F4D23C' },
  ice:      { main: '#74CEC0', bg: '#74CEC0' },
  fighting: { main: '#CE416B', bg: '#CE416B' },
  poison:   { main: '#A33EA1', bg: '#A33EA1' },
  ground:   { main: '#D97845', bg: '#D97845' },
  flying:   { main: '#8FA8DD', bg: '#8FA8DD' },
  psychic:  { main: '#F97176', bg: '#F97176' },
  bug:      { main: '#90C12C', bg: '#90C12C' },
  rock:     { main: '#C6B889', bg: '#C6B889' },
  ghost:    { main: '#5269AD', bg: '#5269AD' },
  dragon:   { main: '#0B6DC3', bg: '#0B6DC3' },
  dark:     { main: '#5B5466', bg: '#5B5466' },
  steel:    { main: '#62B0D7', bg: '#62B0D7' },
  fairy:    { main: '#EC8FE6', bg: '#EC8FE6' },
};

export const TYPE_NAMES_PT = {
  normal: 'Normal', fire: 'Fogo', water: 'Água', grass: 'Grama',
  electric: 'Elétrico', ice: 'Gelo', fighting: 'Lutador', poison: 'Venenoso',
  ground: 'Terrestre', flying: 'Voador', psychic: 'Psíquico', bug: 'Inseto',
  rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão', dark: 'Noturno',
  steel: 'Metal', fairy: 'Fada',
};

export const getTypeColor = (type) => TYPE_COLORS[type?.toLowerCase()] || TYPE_COLORS.normal;
export const getTypeName  = (type) => TYPE_NAMES_PT[type?.toLowerCase()] || type;
