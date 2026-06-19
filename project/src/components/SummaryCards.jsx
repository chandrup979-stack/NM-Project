import { useExpense } from '../context/ExpenseContext';
import { formatCurrency } from '../utils/helpers';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

export default function SummaryCards() {
  const { state } = useExpense();

  const income = state.transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const expense = state.transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = income - expense;

  return (
    <div className="summary-cards">
      <div className="card balance">
        <Wallet size={28} />
        <div>
          <p>Total Balance</p>
          <h2>{formatCurrency(balance)}</h2>
        </div>
      </div>

      <div className="card income">
        <TrendingUp size={28} />
        <div>
          <p>Total Income</p>
          <h2>{formatCurrency(income)}</h2>
        </div>
      </div>

      <div className="card expense">
        <TrendingDown size={28} />
        <div>
          <p>Total Expense</p>
          <h2>{formatCurrency(expense)}</h2>
        </div>
      </div>
    </div>
  );
}