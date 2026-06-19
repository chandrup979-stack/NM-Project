import { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import { Trash2, Edit2, ArrowUpCircle, ArrowDownCircle, Download } from 'lucide-react';
import Filters from './Filters';

export default function TransactionList() {
  const { state, dispatch, setEditingTransaction } = useExpense();
  const [filters, setFilters] = useState({ type: 'all', category: 'all', search: '', from: '', to: '' });

  const filtered = state.transactions.filter(t => {
    const typeMatch = filters.type === 'all' || t.type === filters.type;
    const catMatch = filters.category === 'all' || t.category === filters.category;
    const searchMatch = t.title.toLowerCase().includes(filters.search.toLowerCase());
    const fromMatch = !filters.from || t.date >= filters.from;
    const toMatch = !filters.to || t.date <= filters.to;
    return typeMatch && catMatch && searchMatch && fromMatch && toMatch;
  });

  const exportCSV = () => {
    if (filtered.length === 0) return;

    const headers = ['Title', 'Type', 'Category', 'Amount', 'Date'];
    const rows = filtered.map(t => [t.title, t.type, t.category, t.amount, t.date]);

    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="transaction-list-card">
      <div className="chart-header">
        <h3>Transaction History</h3>
        <button className="export-btn" onClick={exportCSV}>
          <Download size={16} /> Export CSV
        </button>
      </div>

      <Filters filters={filters} setFilters={setFilters} />

      {filtered.length === 0 ? (
        <p className="empty-text">No transactions found</p>
      ) : (
        <div className="transaction-list">
          {filtered.map(t => (
            <div key={t.id} className="transaction-item">
              <div className="transaction-icon">
                {t.type === 'income'
                  ? <ArrowUpCircle className="icon income" size={22} />
                  : <ArrowDownCircle className="icon expense" size={22} />}
              </div>
              <div className="transaction-info">
                <h4>{t.title}</h4>
                <p>{t.category} • {formatDate(t.date)}</p>
              </div>
              <div className={`transaction-amount ${t.type}`}>
                {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
              </div>
              <div className="action-btns">
                <button className="edit-btn" onClick={() => setEditingTransaction(t)}>
                  <Edit2 size={16} />
                </button>
                <button className="delete-btn" onClick={() => dispatch({ type: 'DELETE', payload: t.id })}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}