import { useState, useEffect, useRef, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import {
  Shield, Fingerprint, BadgeCheck, Search, Users, FileCheck, Activity, Clock,
  ArrowUpRight, GraduationCap, BookOpen, Award, AlertTriangle, Lock, Database,
  ChevronRight, TrendingUp, CheckCircle, XCircle, UserCheck
} from 'lucide-react';

const QUICK_ACTIONS = [
  { path: '/enrol', label: 'Enrol Citizen', icon: Fingerprint, desc: 'Biometric registration & identity verification', color: '#006400' },
  { path: '/issue', label: 'Issue Credential', icon: BadgeCheck, desc: 'Generate tamper-proof digital credential', color: '#FFB300' },
  { path: '/verify', label: 'Verify Credential', icon: Search, desc: 'Zero-knowledge proof verification', color: '#D32F2F' },
];

const STATS = [
  { label: 'Citizens Enrolled', value: '42,847', change: '+12.3%', icon: Users, color: '#006400' },
  { label: 'Credentials Issued', value: '38,291', change: '+18.7%', icon: BadgeCheck, color: '#FFB300' },
  { label: 'Verifications Today', value: '1,439', change: '+7.2%', icon: Search, color: '#2563eb' },
  { label: 'Security Events', value: '0', change: 'All Clear', icon: Shield, color: '#059669' },
];

const RECENT_ACTIVITY = [
  { action: 'Credential Issued', user: 'Chido Masuku', citizen: 'Tanaka Moyo', time: '2 min ago', type: 'issue' },
  { action: 'Identity Verified', user: 'Tendai Mukanya', citizen: 'Rufaro Chigumira', time: '15 min ago', type: 'verify' },
  { action: 'Citizen Enrolled', user: 'Takudzwa Sibanda', citizen: 'Nyaradzo Gumbo', time: '1 hr ago', type: 'enrol' },
  { action: 'Credential Verified', user: 'Chido Masuku', citizen: 'Tafadzwa Nyoni', time: '2 hr ago', type: 'verify' },
  { action: 'Issuance Certified', user: 'Tendai Mukanya', citizen: 'Kudzai Mafunga', time: '3 hr ago', type: 'issue' },
];

export default function Dashboard() {
  const { user, isDemo } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container" style={{ flex: 1, paddingTop: '1.5rem' }}>
        {/* Hero Banner */}
        <div className="animate-fade-in-up" style={{
          background: 'linear-gradient(135deg, #001a00 0%, #003300 50%, #004b00 100%)',
          borderRadius: '20px', padding: '2.5rem', marginBottom: '2rem', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: '50%', right: '-5%', transform: 'translateY(-50%)', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,179,0,0.08), transparent 70%)' }} />
          <div style={{ position: 'absolute', bottom: '-30%', left: '20%', width: '200px', height: '200px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.03), transparent 70%)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 12px', background: 'rgba(255,179,0,0.15)', borderRadius: '20px', color: '#FFB300', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                <GraduationCap size={14} /> EduBridge Pilot Programme
              </div>
              {isDemo && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 12px', background: 'rgba(255,179,0,0.15)', borderRadius: '20px', color: '#FFB300', fontSize: '0.75rem', fontWeight: 600 }}>
                  <Activity size={14} /> Demo Mode
                </div>
              )}
            </div>
            <h1 style={{ color: '#fff', fontSize: '1.8rem', margin: 0, fontWeight: 700 }}>
              Welcome back, {user?.name || 'Officer'}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', margin: '8px 0 0 0', fontSize: '0.95rem' }}>
              Republic of Zimbabwe &mdash; Official Credentials Vault &mdash; {' '}
              {user?.role === 'admin' ? 'System Administrator' : user?.role === 'issuer' ? 'Credential Issuer' : 'Enrolment Officer'}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '2rem' }}>
          {STATS.map((stat, i) => (
            <div key={stat.label} className={`glass-panel hover-lift stagger-${i + 1}`} style={{ padding: '1.25rem', animation: 'fadeInUp 0.5s ease forwards' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${stat.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <stat.icon size={20} style={{ color: stat.color }} />
                </div>
                <span style={{ fontSize: '0.75rem', color: stat.change === 'All Clear' ? '#059669' : '#64748b', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {stat.change !== 'All Clear' && <TrendingUp size={12} />}
                  {stat.change}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700, color: '#0f172a' }}>{stat.value}</p>
              <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.8rem' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions + Activity */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', '@media (max-width: 768px)': { gridTemplateColumns: '1fr' } }}>
          {/* Quick Actions */}
          <div className="animate-fade-in-up stagger-3" style={{ animation: 'fadeInUp 0.5s ease forwards', opacity: 0 }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={18} style={{ color: 'var(--primary-green)' }} /> Quick Actions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {QUICK_ACTIONS.map(action => (
                <button key={action.path} onClick={() => navigate(action.path)}
                  className="glass-panel hover-lift"
                  style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '1.25rem', cursor: 'pointer', textAlign: 'left', width: '100%', border: 'none', fontFamily: 'var(--font)' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${action.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <action.icon size={24} style={{ color: action.color }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, color: '#0f172a', margin: 0 }}>{action.label}</p>
                    <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.82rem' }}>{action.desc}</p>
                  </div>
                  <ChevronRight size={18} style={{ color: '#94a3b8', flexShrink: 0 }} />
                </button>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="animate-fade-in-up stagger-4" style={{ animation: 'fadeInUp 0.5s ease forwards', opacity: 0 }}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={18} style={{ color: 'var(--primary-green)' }} /> Recent Activity
            </h2>
            <div className="glass-panel" style={{ padding: '1rem' }}>
              {RECENT_ACTIVITY.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: i < RECENT_ACTIVITY.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: item.type === 'issue' ? 'rgba(255,179,0,0.12)' : item.type === 'enrol' ? 'rgba(0,100,0,0.12)' : 'rgba(37,99,235,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {item.type === 'issue' ? <BadgeCheck size={16} style={{ color: '#b87f00' }} /> : item.type === 'enrol' ? <Fingerprint size={16} style={{ color: 'var(--primary-green)' }} /> : <Search size={16} style={{ color: '#2563eb' }} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 500, color: '#0f172a' }}>{item.action}</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: '#64748b' }}>
                      {item.user} &rarr; {item.citizen}
                    </p>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8', whiteSpace: 'nowrap' }}>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security Overview Card */}
        <div className="animate-fade-in-up" style={{ animation: 'fadeInUp 0.5s ease 0.5s forwards', opacity: 0, marginTop: '2rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={18} style={{ color: 'var(--primary-green)' }} /> Security &amp; Encryption Status
          </h2>
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Lock size={18} style={{ color: '#059669' }} />
                <div><p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500 }}>AES-256-GCM</p><p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>Data at Rest</p></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Lock size={18} style={{ color: '#059669' }} />
                <div><p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500 }}>TLS 1.3</p><p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>Data in Transit</p></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Database size={18} style={{ color: '#059669' }} />
                  <div><p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500 }}>SHA-3-256</p><p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>Hashing + Salt</p></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <UserCheck size={18} style={{ color: '#059669' }} />
                <div><p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500 }}>Zero-Knowledge Proof</p><p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b' }}>Privacy Verification</p></div>
              </div>
            </div>
          </div>
        </div>

        {/* Pilot Programme Banner */}
        <div className="stagger-4 animate-fade-in-up" style={{ animation: 'fadeInUp 0.5s ease 0.6s forwards', opacity: 0, marginTop: '2rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255,179,0,0.04)', border: '1px solid rgba(255,179,0,0.15)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <GraduationCap size={32} style={{ color: '#b87f00' }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  EduBridge Digital Learner Passport
                  <span className="badge badge-gold">Pilot</span>
                </h3>
                <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.82rem' }}>
                  Ministry of Primary and Secondary Education &bull; Zimbabwe School Examinations Council (ZIMSEC) &bull; Digital identity for every learner
                </p>
              </div>
              <button onClick={() => navigate('/enrol')} className="btn btn-gold" style={{ flexShrink: 0 }}>
                Get Started <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '1.5rem 2rem', textAlign: 'center', color: '#94a3b8', fontSize: '0.75rem' }}>
        <p style={{ margin: 0 }}>Republic of Zimbabwe &mdash; Official Credentials Vault &copy; {new Date().getFullYear()}</p>
        <p style={{ margin: '4px 0 0 0' }}>Ministry of Information Communication Technology and Courier Services &bull; Ministry of Primary and Secondary Education</p>
        <p style={{ margin: '4px 0 0 0', color: '#cbd5e1' }}>All access is monitored, logged, and audited. Unauthorised access is prohibited.</p>
        <p style={{ margin: '8px 0 0 0', color: '#64748b', borderTop: '1px solid var(--border-color)', paddingTop: '8px', fontSize: '0.7rem' }}>
          Developed by <strong>Pardon Mahara</strong> &mdash; NextlyTech &mdash; <a href="mailto:nextly@zohomail.com" style={{ color: '#94a3b8', textDecoration: 'none' }}>nextly@zohomail.com</a> &mdash; MIT License
        </p>
      </footer>
    </div>
  );
}
