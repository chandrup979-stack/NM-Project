import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import CategoryChart from '../components/CategoryChart';
import TrendChart from '../components/TrendChart';
import SummaryCards from '../components/SummaryCards';

export default function Analytics() {
  return (
    <div className="page">
      <Navbar />
      <div className="page-content">
        <BackButton label="Back to Dashboard" />
        <div className="page-header">
          <div>
            <h1>Analytics & Insights</h1>
            <p>Deep dive into your spending patterns</p>
          </div>
        </div>

        <SummaryCards />

        <div className="analytics-grid">
          <CategoryChart />
          <TrendChart />
        </div>
      </div>
    </div>
  );
}