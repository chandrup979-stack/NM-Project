import { useState, useEffect } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { CATEGORIES } from '../utils/helpers';
import { PlusCircle, Edit3 } from 'lucide-react';

export default function AddTransaction() {
  const { dispatch, editingTransaction, setEditingTransaction } = useExpense();

  const emptyForm = {
    type: 'expense',
    title: '',
    amount: '',
    category: CATEGORIES.expense[0],
    date: new Date().toISOString().split('T')[0]
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingTransaction) {
      setForm(editingTransaction);
    } else {
      setForm(emptyForm);
    }
  }, [editingTransaction]);

  const handleTypeChange = (type) => {
    setForm({ ...form, type, category: CATEGORIES[type][0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;

    if (editingTransaction) {
      dispatch({ type: 'EDIT', payload: { ...form, amount: Number(form.amount) } });
      setEditingTransaction(null);
    } else {
      dispatch({
        type: 'ADD',
        payload: { ...form, id: Date.now(), amount: Number(form.amount) }
      });
    }

    setForm(emptyForm);
  };

  const handleCancel = () => {
    setEditingTransaction(null);
    setForm(emptyForm);
  };

  return (
    <form className="add-transaction-form" onSubmit={handleSubmit}>
      <h3>
        {editingTransaction ? <Edit3 size={20} /> : <PlusCircle size={20} />}
        {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
      </h3>

      <div className="type-toggle">
        <button
          type="button"
          className={form.type === 'expense' ? 'active expense' : ''}
          onClick={() => handleTypeChange('expense')}
        >
          Expense
        </button>
        <button
          type="button"
          className={form.type === 'income' ? 'active income' : ''}
          onClick={() => handleTypeChange('income')}
        >
          Income
        </button>
      </div>

      <input
        type="text"
        placeholder="Title (e.g. Groceries)"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        required
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={e => setForm({ ...form, amount: e.target.value })}
        min="1"
        required
      />

      <select
        value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })}
      >
        {CATEGORIES[form.type].map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <input
        type="date"
        value={form.date}
        onChange={e => setForm({ ...form, date: e.target.value })}
        required
      />

      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {editingTransaction ? 'Update Transaction' : 'Add Transaction'}
        </button>
        {editingTransaction && (
          <button type="button" className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}