import { CATEGORIES } from '../utils/helpers';

export default function Filters({ filters, setFilters }) {
  const allCategories = [...new Set([...CATEGORIES.expense, ...CATEGORIES.income])];

  return (
    <div className="filters">
      <select
        value={filters.type}
        onChange={e => setFilters({ ...filters, type: e.target.value })}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        value={filters.category}
        onChange={e => setFilters({ ...filters, category: e.target.value })}
      >
        <option value="all">All Categories</option>
        {allCategories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <input
        type="date"
        value={filters.from}
        onChange={e => setFilters({ ...filters, from: e.target.value })}
        title="From date"
      />

      <input
        type="date"
        value={filters.to}
        onChange={e => setFilters({ ...filters, to: e.target.value })}
        title="To date"
      />

      <input
        type="text"
        placeholder="Search transactions..."
        value={filters.search}
        onChange={e => setFilters({ ...filters, search: e.target.value })}
      />
    </div>
  );
}