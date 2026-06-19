import { createContext, useContext, useReducer, useState, useEffect } from 'react';

const ExpenseContext = createContext();

const initialState = {
  transactions: JSON.parse(localStorage.getItem('transactions')) || []
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'DELETE':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    case 'EDIT':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        )
      };
    default:
      return state;
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [darkMode, setDarkMode] = useState(JSON.parse(localStorage.getItem('darkMode')) || false);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(state.transactions));
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <ExpenseContext.Provider value={{ state, dispatch, editingTransaction, setEditingTransaction, darkMode, setDarkMode }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpense = () => useContext(ExpenseContext);