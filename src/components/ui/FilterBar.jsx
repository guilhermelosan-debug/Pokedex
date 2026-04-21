import { TYPE_NAMES_PT } from '../../utils/typeColors.jsx';

const ORDERS = [
  { id: 'num-asc',  label: 'Menor nº' },
  { id: 'num-desc', label: 'Maior nº' },
  { id: 'abc-asc',  label: 'A → Z' },
  { id: 'abc-desc', label: 'Z → A' },
];

export default function FilterBar({ selectedType, onTypeChange, selectedOrder, onOrderChange }) {
  return (
    <div className="filter-bar">
      <select
        className="filter-select"
        value={selectedType}
        onChange={e => onTypeChange(e.target.value)}
        aria-label="Filtrar por tipo"
      >
        <option value="">Todos os tipos</option>
        {Object.entries(TYPE_NAMES_PT).map(([key, label]) => (
          <option key={key} value={key}>{label}</option>
        ))}
      </select>

      <select
        className="filter-select"
        value={selectedOrder}
        onChange={e => onOrderChange(e.target.value)}
        aria-label="Ordenar"
      >
        {ORDERS.map(o => (
          <option key={o.id} value={o.id}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
