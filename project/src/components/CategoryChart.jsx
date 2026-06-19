import { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useExpense } from '../context/ExpenseContext';
import { getCategorySummary, formatCurrency } from '../utils/helpers';

const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

export default function CategoryChart() {
  const { state } = useExpense();
  const [type, setType] = useState('expense');

  const data = getCategorySummary(state.transactions, type);

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Category Breakdown</h3>
        <div className="type-toggle small">
          <button
            className={type === 'expense' ? 'active expense' : ''}
            onClick={() => setType('expense')}
          >
            Expense
          </button>
          <button
            className={type === 'income' ? 'active income' : ''}
            onClick={() => setType('income')}
          >
            Income
          </button>
        </div>
      </div>

      {data.length === 0 ? (
        <p className="empty-text">No {type} data yet</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              innerRadius={50}
              paddingAngle={2}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}