import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import TransactionList from '../components/TransactionList';

export default function Transactions() {
  return (
    <div className="page">
      <Navbar />
      <div className="page-content">
        <BackButton label="Back to Dashboard" />
        <div className="page-header">
          <div>
            <h1>Transaction History</h1>
            <p>View, search, edit and manage all your transactions</p>
          </div>
        </div>

        <TransactionList />
      </div>
    </div>
  );
}