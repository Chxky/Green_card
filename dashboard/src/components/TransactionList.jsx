import { formatCurrency } from '../utils/formatCurrency';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

export default function TransactionList({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginTop: '2rem' }}>
        <p style={{ color: 'var(--text-muted)' }}>No transactions yet.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ marginTop: '2rem', overflow: 'hidden' }}>
      <h3 style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', margin: 0 }}>
        Recent Transactions
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {transactions.map((tx) => (
          <div key={tx._id} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem 1.5rem',
            borderBottom: '1px solid var(--border-color)',
            transition: 'background 0.2s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                background: tx.type === 'deposit' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: tx.type === 'deposit' ? '#10b981' : '#ef4444',
                padding: '10px',
                borderRadius: '50%',
                display: 'flex'
              }}>
                {tx.type === 'deposit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
              </div>
              <div>
                <p style={{ margin: '0 0 4px 0', fontWeight: 500 }}>{tx.description || tx.type}</p>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {new Date(tx.date).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div style={{
              fontWeight: 600,
              color: tx.type === 'deposit' ? '#10b981' : '#ef4444'
            }}>
              {tx.type === 'deposit' ? '+' : '-'}{formatCurrency(tx.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
