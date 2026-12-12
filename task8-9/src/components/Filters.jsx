import { taskFilters } from '../model';
export default function Filters({ filter, onFilter }) {
  return (
    <nav className="filters" aria-label="Фильтр задач">
      {Object.entries(taskFilters).map(([value, item]) => (
        <button
          type="button"
          key={value}
          aria-pressed={filter === value}
          onClick={() => onFilter(value)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
