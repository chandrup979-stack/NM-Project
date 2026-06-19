import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useExpense } from '../context/ExpenseContext';
import { getMonthlyTrend, formatCurrency } from '../utils/helpers';

export default function TrendChart() {
  const { state } = useExpense();
  const data = getMonthlyTrend(state.transactions);

  return (
    <div className="chart-card">
      <h3>Monthly Income vs Expense</h3>
      {data.length === 0 ? (
        <p className="empty-text">No data yet</p>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Legend />
            <Bar dataKey="income" fill="#10b981" name="Income" radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" fill="#ef4444" name="Expense" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}