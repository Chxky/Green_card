import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatCurrency';
import { Users, DollarSign, Activity, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': `Bearer ${token}` };

        const [statsRes, usersRes, txRes] = await Promise.all([
          fetch('/api/admin/stats', { headers }),
          fetch('/api/admin/users', { headers }),
          fetch('/api/admin/transactions', { headers })
        ]);

        if (!statsRes.ok || !usersRes.ok || !txRes.ok) {
          throw new Error('Failed to fetch admin data');
        }

        setStats(await statsRes.json());
        setUsers(await usersRes.json());
        setTransactions(await txRes.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading Admin Panel...</div>;
  }

  if (error) {
    return <div style={{ color: '#ef4444', textAlign: 'center', marginTop: '2rem' }}>Error: {error}</div>;
  }

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ color: 'var(--primary-green)', margin: 0 }}>Admin Control Panel</h1>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>System overview & management</p>
        </div>
        <Link to="/" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>
      </header>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(0, 100, 0, 0.2)', color: 'var(--primary-green)', padding: '12px', borderRadius: '12px' }}>
            <Users size={24} />
          </div>
          <div>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>Total Users</p>
            <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{stats?.totalUsers || 0}</h2>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(255, 179, 0, 0.2)', color: 'var(--accent-gold)', padding: '12px', borderRadius: '12px' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>Total Platform Funds</p>
            <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{formatCurrency(stats?.totalFunds || 0)}</h2>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(211, 47, 47, 0.2)', color: 'var(--accent-red)', padding: '12px', borderRadius: '12px' }}>
            <Activity size={24} />
          </div>
          <div>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>Total Transactions</p>
            <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{stats?.totalTransactions || 0}</h2>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        {/* Users Table */}
        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          <h3 style={{ padding: '1.5rem', margin: 0, borderBottom: '1px solid var(--border-color)' }}>User Directory</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Name</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Email</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Role</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Balance</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem 1.5rem' }}>{u.name}</td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{u.email}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        background: u.role === 'admin' ? 'rgba(211, 47, 47, 0.2)' : 'rgba(255,255,255,0.1)', 
                        color: u.role === 'admin' ? 'var(--accent-red)' : 'var(--text-main)', 
                        padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem' 
                      }}>
                        {u.role.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>{u.wallet ? formatCurrency(u.wallet.balance) : 'No Wallet'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Global Transactions */}
        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          <h3 style={{ padding: '1.5rem', margin: 0, borderBottom: '1px solid var(--border-color)' }}>Global Transactions</h3>
          <div style={{ overflowX: 'auto', maxHeight: '500px', overflowY: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>User</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Type</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Amount</th>
                  <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(tx => (
                  <tr key={tx._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      {tx.walletId?.userId?.name || 'Unknown'}
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{tx.walletId?.userId?.email}</div>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        color: tx.type === 'deposit' ? 'var(--primary-green)' : 'var(--accent-red)',
                        textTransform: 'capitalize'
                      }}>
                        {tx.type}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>{formatCurrency(tx.amount)}</td>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {new Date(tx.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
