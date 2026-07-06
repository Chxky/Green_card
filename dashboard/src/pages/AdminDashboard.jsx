import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import {
  Shield, Users, FileText, Activity, Clock, Search, CheckCircle, XCircle,
  TrendingUp, BarChart3, Fingerprint, BadgeCheck, UserCog, AlertTriangle,
  Database, Lock, Server, Download, ChevronRight, MoreVertical, RefreshCw
} from 'lucide-react';

const USER_DIRECTORY = [
  { name: 'Tendai Mukanya', email: 'tendai@idbridge.gov.zw', role: 'Admin', status: 'Active', lastActive: 'Just now' },
  { name: 'Chido Masuku', email: 'chido@idbridge.gov.zw', role: 'Officer', status: 'Active', lastActive: '15 min ago' },
  { name: 'Takudzwa Sibanda', email: 'takudzwa@idbridge.gov.zw', role: 'Issuer', status: 'Active', lastActive: '1 hr ago' },
  { name: 'Rutendo Gumbo', email: 'rutendo@idbridge.gov.zw', role: 'Officer', status: 'Inactive', lastActive: '3 days ago' },
];

const CREDENTIAL_LOG = [
  { citizen: 'Tanaka Moyo', type: 'Digital Learner Passport', issuer: 'Chido Masuku', status: 'Issued', time: '2 min ago' },
  { citizen: 'Rufaro Chigumira', type: 'Identity Credential', issuer: 'Takudzwa Sibanda', status: 'Verified', time: '15 min ago' },
  { citizen: 'Nyaradzo Gumbo', type: 'Digital Learner Passport', issuer: 'Chido Masuku', status: 'Issued', time: '1 hr ago' },
  { citizen: 'Tafadzwa Nyoni', type: 'Digital Learner Passport', issuer: 'Tendai Mukanya', status: 'Verified', time: '2 hr ago' },
];

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = USER_DIRECTORY.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container" style={{ flex: 1, paddingTop: '1.5rem' }}>
        {/* Header */}
        <div className="animate-fade-in-up" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0,100,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={24} style={{ color: 'var(--primary-green)' }} />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>Admin Dashboard</h1>
              <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>
                System Administration &mdash; Republic of Zimbabwe Official Credentials Vault
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '2rem' }}>
          {[
            { label: 'Total Officers', value: '24', icon: Users, color: '#006400' },
            { label: 'Active Today', value: '18', icon: Activity, color: '#2563eb' },
            { label: 'Issuance Volume (30d)', value: '3,842', icon: BadgeCheck, color: '#FFB300' },
            { label: 'System Uptime', value: '99.97%', icon: Server, color: '#059669' },
          ].map((stat, i) => (
            <div key={stat.label} className={`glass-panel hover-lift stagger-${i + 1}`} style={{ padding: '1.25rem', animation: 'fadeInUp 0.5s ease forwards', opacity: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${stat.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <stat.icon size={20} style={{ color: stat.color }} />
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>{stat.value}</p>
              <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.8rem' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', '@media (max-width: 768px)': { gridTemplateColumns: '1fr' } }}>
          {/* User Directory */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={16} style={{ color: 'var(--primary-green)' }} /> Officer Directory
              </h2>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{USER_DIRECTORY.length} users</span>
            </div>
            <div style={{ position: 'relative', marginBottom: '12px' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                className="input-field"
                style={{ paddingLeft: '36px' }}
                placeholder="Search officers..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="glass-panel" style={{ overflow: 'hidden' }}>
              {filteredUsers.map((u, i) => (
                <div key={u.email} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderBottom: i < filteredUsers.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: u.role === 'Admin' ? 'rgba(0,100,0,0.12)' : u.role === 'Issuer' ? 'rgba(255,179,0,0.12)' : 'rgba(37,99,235,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: u.role === 'Admin' ? 'var(--primary-green)' : u.role === 'Issuer' ? '#b87f00' : '#2563eb', fontWeight: 600, fontSize: '0.85rem' }}>
                    {u.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 500, color: '#0f172a' }}>{u.name}</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: '#64748b' }}>{u.email}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`badge ${u.status === 'Active' ? 'badge-green' : 'badge-red'}`} style={{ fontSize: '0.7rem' }}>{u.status}</span>
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.68rem', color: '#94a3b8' }}>{u.lastActive}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.68rem', fontWeight: 500, background: u.role === 'Admin' ? 'rgba(0,100,0,0.08)' : u.role === 'Issuer' ? 'rgba(255,179,0,0.1)' : 'rgba(37,99,235,0.08)', color: u.role === 'Admin' ? 'var(--primary-green)' : u.role === 'Issuer' ? '#b87f00' : '#2563eb' }}>
                      {u.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Credential Activity Log */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FileText size={16} style={{ color: 'var(--primary-green)' }} /> Credential Activity Log
              </h2>
              <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
                <Download size={14} /> Export
              </button>
            </div>
            <div className="glass-panel" style={{ overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr', padding: '10px 16px', borderBottom: '1px solid var(--border-color)', fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                <span>Citizen</span>
                <span>Type</span>
                <span>Officer</span>
                <span>Status</span>
              </div>
              {CREDENTIAL_LOG.map((entry, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr', alignItems: 'center', padding: '12px 16px', borderBottom: i < CREDENTIAL_LOG.length - 1 ? '1px solid var(--border-color)' : 'none', fontSize: '0.82rem' }}>
                  <span style={{ fontWeight: 500, color: '#0f172a' }}>{entry.citizen}</span>
                  <span style={{ color: '#64748b', fontSize: '0.78rem' }}>{entry.type}</span>
                  <span style={{ color: '#64748b', fontSize: '0.78rem' }}>{entry.issuer}</span>
                  <span><span className={`badge ${entry.status === 'Issued' ? 'badge-gold' : 'badge-green'}`} style={{ fontSize: '0.68rem' }}>{entry.status}</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="animate-fade-in-up glass-panel" style={{ marginTop: '2rem', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Server size={16} style={{ color: '#059669' }} /> System Health &amp; Security
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Lock size={16} style={{ color: '#059669' }} />
              <div><p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500 }}>Encryption</p><p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>AES-256-GCM / TLS 1.3</p></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Database size={16} style={{ color: '#059669' }} />
              <div><p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500 }}>Database</p><p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>MongoDB &bull; Encrypted at rest</p></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Activity size={16} style={{ color: '#059669' }} />
              <div><p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500 }}>API Status</p><p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>All services operational</p></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckCircle size={16} style={{ color: '#059669' }} />
              <div><p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500 }}>Audit Trail</p><p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>Immutable, write-once logging</p></div>
            </div>
          </div>
        </div>
      </main>
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '1.5rem 2rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.75rem' }}>
        <p style={{ margin: 0 }}>Republic of Zimbabwe &mdash; Official Credentials Vault &copy; {new Date().getFullYear()}</p>
        <p style={{ margin: '4px 0 0 0', color: '#cbd5e1' }}>All access is monitored, logged, and audited. Unauthorised access is prohibited.</p>
        <p style={{ margin: '8px 0 0 0', color: '#64748b', borderTop: '1px solid var(--border-color)', paddingTop: '8px', fontSize: '0.7rem' }}>
          Developed by <strong>Pardon Mahara</strong> &mdash; NextlyTech &mdash; <a href="mailto:nextly@zohomail.com" style={{ color: '#94a3b8', textDecoration: 'none' }}>nextly@zohomail.com</a> &mdash; MIT License
        </p>
      </footer>
    </div>
  );
}
