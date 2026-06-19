import Navbar from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import AddTransaction from '../components/AddTransaction';
import CategoryChart from '../components/CategoryChart';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <div>
            <h1>Welcome back, {user?.name} 👋</h1>
            <p>Here's your financial overview</p>
          </div>
        </div>

        <SummaryCards />

        <div className="main-grid">
          <div className="left-col">
            <AddTransaction />
          </div>
          <div className="right-col">
            <CategoryChart />
          </div>
        </div>
      </div>
    </div>
  );
}