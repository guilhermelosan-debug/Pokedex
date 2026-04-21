import { getTypeColor, getTypeName } from '../../utils/typeColors.jsx';

export default function TypeBadge({ type }) {
  const { bg } = getTypeColor(type);
  const isLight = ['electric', 'fairy'].includes(type?.toLowerCase());
  return (
    <span
      className="type-badge"
      style={{ background: bg, color: isLight ? '#444' : '#fff' }}
    >
      {getTypeName(type)}
    </span>
  );
}
