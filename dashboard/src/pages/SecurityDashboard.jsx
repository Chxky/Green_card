import { useContext } from 'react';
import Navbar from '../components/Navbar';
import { AuthContext } from '../context/AuthContext';
import {
  Shield, Lock, Key, Fingerprint, Server, Database, Wifi, FileText,
  Users, Activity, CheckCircle, XCircle, AlertTriangle, Eye, FileSearch,
  BookOpen, Printer, Globe, Sliders, Clock, Download, Share2
} from 'lucide-react';

const SECURITY_LAYERS = [
  {
    title: 'Data at Rest Encryption',
    icon: Database,
    status: 'Active',
    color: '#059669',
    detail: 'AES-256-GCM — All citizen PII, biometric templates, and credential data encrypted with unique per-record keys.',
    sub: 'Key rotation: 90 days &bull; HSM-backed key store',
  },
  {
    title: 'Data in Transit',
    icon: Wifi,
    status: 'Active',
    color: '#059669',
    detail: 'TLS 1.3 — All API traffic, WebSocket sessions, and inter-service communication fully encrypted.',
    sub: 'Certificate: ECDSA P-384 &bull; HSTS preloaded',
  },
  {
    title: 'Password Hashing',
    icon: Lock,
    status: 'Active',
    color: '#059669',
    detail: 'bcrypt with cost factor 12 — All officer/admin passwords hashed with unique per-user salts.',
    sub: 'Argon2id upgrade scheduled Q3 2026',
  },
  {
    title: 'Authentication',
    icon: Key,
    status: 'Active',
    color: '#059669',
    detail: 'JWT with RS256 signatures &bull; 24-hour expiry &bull; Refresh token rotation &bull; Rate-limited login endpoints.',
    sub: 'MFA: TOTP (optional, on roadmap)',
  },
  {
    title: 'Zero-Knowledge Proofs',
    icon: Eye,
    status: 'Active',
    color: '#059669',
    detail: 'Credential verification without revealing underlying PII. Verifier sees only the attestation, not the data.',
    sub: 'zk-SNARK based &bull; Selective disclosure',
  },
  {
    title: 'Blockchain Hash Anchoring',
    icon: Share2,
    status: 'Production',
    color: '#2563eb',
    detail: 'Every issued credential hash is anchored to the public ledger for tamper-evident audit trail.',
    sub: 'Algorand blockchain &bull; SHA-3-256 leaf hashes',
  },
  {
    title: 'Audit Logging',
    icon: FileText,
    status: 'Active',
    color: '#059669',
    detail: 'All access, modifications, and verification events logged with immutable write-once storage.',
    sub: 'Log retention: 7 years &bull; SIEM integration: Splunk',
  },
  {
    title: 'Rate Limiting & DoS Protection',
    icon: Sliders,
    status: 'Active',
    color: '#059669',
    detail: 'Per-IP rate limiting on auth endpoints, credential issuance, and verification API calls.',
    sub: '100 req/min per IP &bull; Exponential backoff',
  },
];

const COMPLIANCE = [
  { label: 'Data Protection Act (Zimbabwe)', status: 'Compliant', icon: FileSearch },
  { label: 'GDPR (Data portability)', status: 'Compliant', icon: Globe },
  { label: 'ISO 27001:2022', status: 'In Progress', icon: BookOpen },
  { label: 'SADC e-Governance Framework', status: 'Compliant', icon: Users },
];

export default function SecurityDashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container" style={{ flex: 1, paddingTop: '1.5rem' }}>
        {/* Header */}
        <div className="animate-fade-in-up" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(5,150,105,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={24} style={{ color: '#059669' }} />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>Security &amp; Encryption Overview</h1>
              <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Republic of Zimbabwe &mdash; Official Credentials Vault</p>
            </div>
          </div>
        </div>

        {/* Overall Status */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '2rem', '@media (max-width: 768px)': { gridTemplateColumns: '1fr' } }}>
            <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '3px solid #059669' }}>
              <p style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Security Posture</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#059669', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={20} /> Secure
              </p>
            </div>
            <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '3px solid #2563eb' }}>
              <p style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Active Protections</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>8/8</p>
            </div>
            <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '3px solid #059669' }}>
              <p style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Security Incidents (30d)</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#059669', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={20} /> 0 — All Clear
              </p>
            </div>
          </div>
        </div>

        {/* Encryption at Rest Illustration */}
        <div className="animate-fade-in-up glass-panel" style={{ marginBottom: '2rem', padding: '1.5rem', overflow: 'hidden' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lock size={16} style={{ color: '#059669' }} /> Encryption Architecture
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
            {['Citizen PII', 'Biometrics', 'Credentials', 'Audit Logs'].map((item, i) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', background: 'rgba(5,150,105,0.06)', border: '1px solid rgba(5,150,105,0.12)' }}>
                <Lock size={14} style={{ color: '#059669' }} />
                <span style={{ fontSize: '0.82rem', fontWeight: 500, color: '#0f172a' }}>{item}</span>
                <span style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>AES-256-GCM</span>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748b', fontSize: '0.78rem' }}>
              <ArrowRight size={14} /> HMAC-SHA256 integrity
            </div>
          </div>
        </div>

        {/* Security Layers Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px', marginBottom: '2rem' }}>
          {SECURITY_LAYERS.map((layer, i) => (
            <div key={layer.title} className={`glass-panel hover-lift stagger-${(i % 4) + 1}`} style={{ padding: '1.25rem', animation: 'fadeInUp 0.5s ease forwards', opacity: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${layer.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <layer.icon size={20} style={{ color: layer.color }} />
                </div>
                <span className={`badge ${layer.status === 'Active' || layer.status === 'Compliant' || layer.status === 'Production' || layer.status === 'All Clear' ? 'badge-green' : layer.status === 'In Progress' ? 'badge-gold' : 'badge-red'}`}>
                  {layer.status === 'Active' || layer.status === 'Production' ? <CheckCircle size={12} /> : layer.status === 'In Progress' ? <Clock size={12} /> : <AlertTriangle size={12} />}
                  {layer.status}
                </span>
              </div>
              <h3 style={{ margin: 0, fontSize: '0.92rem', fontWeight: 600, color: '#0f172a' }}>{layer.title}</h3>
              <p style={{ margin: '6px 0 0 0', color: '#64748b', fontSize: '0.82rem', lineHeight: 1.5 }}>{layer.detail}</p>
              <p style={{ margin: '8px 0 0 0', color: '#94a3b8', fontSize: '0.72rem' }}>{layer.sub}</p>
            </div>
          ))}
        </div>

        {/* Compliance */}
        <div className="animate-fade-in-up glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileSearch size={16} style={{ color: '#059669' }} /> Regulatory Compliance
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px' }}>
            {COMPLIANCE.map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <item.icon size={18} style={{ color: item.status === 'Compliant' ? '#059669' : '#b87f00' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 500, color: '#0f172a' }}>{item.label}</p>
                </div>
                <span className={`badge ${item.status === 'Compliant' ? 'badge-green' : 'badge-gold'}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Session Info */}
        <div className="animate-fade-in-up glass-panel" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={16} style={{ color: '#64748b' }} /> Current Session
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
            <div><p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>User</p><p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: 500 }}>{user?.name || 'N/A'}</p></div>
            <div><p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>Role</p><p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: 500, textTransform: 'capitalize' }}>{user?.role || 'N/A'}</p></div>
            <div><p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>Session</p><p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: 500, color: '#059669', display: 'flex', alignItems: 'center', gap: '6px' }}><Lock size={14} /> Encrypted (JWT RS256)</p></div>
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

function ArrowRight(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  );
}
