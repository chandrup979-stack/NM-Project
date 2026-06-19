import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useExpense } from '../context/ExpenseContext';
import { Wallet, LayoutDashboard, List, PieChart, LogOut, Moon, Sun } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { darkMode, setDarkMode } = useExpense();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Wallet size={22} />
        <span>ExpenseIQ</span>
      </div>

      <div className="nav-links">
        <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        <Link to="/transactions" className={location.pathname === '/transactions' ? 'active' : ''}>
          <List size={18} /> Transactions
        </Link>
        <Link to="/analytics" className={location.pathname === '/analytics' ? 'active' : ''}>
          <PieChart size={18} /> Analytics
        </Link>
      </div>

      <div className="nav-right">
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="nav-user">
          <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
          <span>{user?.name}</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
}