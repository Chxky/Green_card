import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import ZiGSubsidyCard from '../components/ZiGSubsidyCard';
import TransactionList from '../components/TransactionList';
import FundWalletModal from '../components/FundWalletModal';
import { PlusCircle, LogOut, ShieldAlert, UserPlus, FileBadge, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const [walletRes, txRes] = await Promise.all([
        fetch('/api/wallet', { headers }),
        fetch('/api/wallet/transactions', { headers })
      ]);

      if (walletRes.ok) {
        setWallet(await walletRes.json());
      }
      if (txRes.ok) {
        setTransactions(await txRes.json());
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleFund = async (amount) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/wallet/fund', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ amount })
      });
      
      if (res.ok) {
        await fetchDashboardData(); // Refresh data
      }
    } catch (err) {
      console.error('Error funding wallet:', err);
    }
  };

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading Dashboard...</div>;
  }

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ color: 'var(--primary-green)', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Coat_of_arms_of_Zimbabwe.svg/120px-Coat_of_arms_of_Zimbabwe.svg.png" alt="Coat of Arms" style={{ height: '40px' }} />
            Republic of Zimbabwe &mdash; National Identity Registry
          </h1>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Welcome back, {user?.name || 'Official'}</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/admin" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <ShieldAlert size={18} /> Admin Panel
          </Link>
          <button onClick={logout} className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ marginBottom: '2rem' }}>
            <ZiGSubsidyCard wallet={wallet} />
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="btn-primary" 
            style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', background: 'var(--accent-gold)', color: '#000' }}
          >
            <PlusCircle size={20} /> Disburse ZiG Subsidy
          </button>

          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 1rem 0' }}>Enrolment Officer Tools</h3>
            <Link to="/enrol" className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              <UserPlus size={20} /> Enrol Citizen
            </Link>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 1rem 0' }}>Issuer Tools</h3>
            <Link to="/issue" className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', textDecoration: 'none', background: 'var(--accent-gold)', color: '#000' }}>
              <FileBadge size={20} /> Issue Credential
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 1rem 0' }}>Verification Portal</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Instantly verify a citizen's credential via USSD or QR code token.</p>
            <Link to="/verify" className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', textDecoration: 'none', background: 'var(--accent-gold)', color: '#000' }}>
              <ShieldCheck size={20} /> Verify Credential
            </Link>
          </div>
        </div>
      </main>

      <FundWalletModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onFund={handleFund} 
      />
    </div>
  );
}
