export const CATEGORIES = {
  expense: ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'],
  income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other']
};

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const getCategorySummary = (transactions, type) => {
  const filtered = transactions.filter(t => t.type === type);
  const summary = {};
  filtered.forEach(t => {
    summary[t.category] = (summary[t.category] || 0) + Number(t.amount);
  });
  return Object.entries(summary).map(([name, value]) => ({ name, value }));
};

export const getMonthlyTrend = (transactions) => {
  const trend = {};
  transactions.forEach(t => {
    const month = new Date(t.date).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    if (!trend[month]) trend[month] = { month, income: 0, expense: 0 };
    if (t.type === 'income') trend[month].income += Number(t.amount);
    else trend[month].expense += Number(t.amount);
  });
  return Object.values(trend);
};