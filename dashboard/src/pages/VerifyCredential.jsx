import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Search, Shield, CheckCircle, XCircle, AlertTriangle, Loader, Eye, Fingerprint, Lock, BadgeCheck } from 'lucide-react';
import { apiVerifyCredential } from '../api';

export default function VerifyCredential() {
  const { isDemo } = useContext(AuthContext);
  const [serialNumber, setSerialNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    setResult(null);

    if (isDemo) {
      await new Promise(r => setTimeout(r, 1200));
      setResult({
        valid: true,
        citizen: 'Tanaka Moyo',
        type: 'Digital Learner Passport',
        issued: '12 Jun 2026',
        issuer: 'Chido Masuku',
        hash: 'a3f5c8d2...e7b1',
        signature: 'VALID — ECDSA P-384',
      });
      setSubmitting(false);
      return;
    }

    try {
      const data = await apiVerifyCredential(serialNumber);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="container" style={{ flex: 1, paddingTop: '1.5rem', maxWidth: '720px' }}>
        <div className="animate-fade-in-up" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(37,99,235,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Search size={24} style={{ color: '#2563eb' }} />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>Verify Credential</h1>
              <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Zero-knowledge credential verification &mdash; no PII exposed</p>
            </div>
          </div>
        </div>

        <div className="glass-panel animate-fade-in-up" style={{ padding: '2rem', animationDelay: '0.1s' }}>
          {error && (
            <div style={{ padding: '14px', borderRadius: '8px', background: 'rgba(211,47,47,0.08)', border: '1px solid rgba(211,47,47,0.2)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: '#b91c1c', fontSize: '0.85rem' }}>
              <AlertTriangle size={18} style={{ flexShrink: 0 }} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
            <label className="input-label">Credential Serial Number</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" className="input-field" value={serialNumber} onChange={e => setSerialNumber(e.target.value)} required placeholder="e.g. ZW-A1B2C3D4" />
              <button type="submit" disabled={submitting} className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
                {submitting ? <Loader size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> : <Search size={16} />} Verify
              </button>
            </div>
          </form>

          {result && (
            <div style={{ animation: 'fadeInUp 0.4s ease' }}>
              <div style={{ padding: '1.5rem', borderRadius: '12px', background: result.valid ? 'rgba(0,100,0,0.04)' : 'rgba(211,47,47,0.04)', border: `1px solid ${result.valid ? 'rgba(0,100,0,0.2)' : 'rgba(211,47,47,0.2)'}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: result.valid ? 'rgba(0,100,0,0.1)' : 'rgba(211,47,47,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {result.valid ? <CheckCircle size={22} style={{ color: 'var(--primary-green)' }} /> : <XCircle size={22} style={{ color: 'var(--accent-red)' }} />}
                  </div>
                  <div>
                    <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: result.valid ? 'var(--primary-green)' : 'var(--accent-red)' }}>
                      {result.valid ? 'Credential Verified' : 'Verification Failed'}
                    </h2>
                    <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.82rem' }}>
                      {result.valid ? 'The credential is authentic and has not been tampered with.' : 'This credential could not be verified.'}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.6)' }}>
                    <p style={{ margin: 0, fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Citizen</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: 500, color: '#0f172a' }}>{result.citizen}</p>
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.6)' }}>
                    <p style={{ margin: 0, fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Credential Type</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: 500, color: '#0f172a' }}>{result.type}</p>
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.6)' }}>
                    <p style={{ margin: 0, fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Issued</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: 500, color: '#0f172a' }}>{result.issued}</p>
                  </div>
                  <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.6)' }}>
                    <p style={{ margin: 0, fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Issuer</p>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', fontWeight: 500, color: '#0f172a' }}>{result.issuer}</p>
                  </div>
                </div>

                <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ padding: '8px 12px', borderRadius: '6px', background: 'rgba(0,0,0,0.03)', fontSize: '0.72rem', color: '#64748b', fontFamily: 'monospace' }}>
                    Hash: {result.hash}
                  </div>
                  <div style={{ padding: '8px 12px', borderRadius: '6px', background: result.valid ? 'rgba(0,100,0,0.06)' : 'rgba(211,47,47,0.06)', fontSize: '0.72rem', color: result.valid ? 'var(--primary-green)' : 'var(--accent-red)', fontWeight: 500 }}>
                    <Lock size={12} style={{ display: 'inline', marginRight: '4px' }} /> {result.signature}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="animate-fade-in-up glass-panel" style={{ marginTop: '1rem', padding: '1rem', display: 'flex', alignItems: 'center', gap: '12px', animationDelay: '0.2s' }}>
          <Eye size={18} style={{ color: '#059669', flexShrink: 0 }} />
          <div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: '#64748b' }}>
              <strong style={{ color: '#0f172a' }}>Zero-Knowledge Proof:</strong> Verification confirms credential authenticity without exposing the citizen's personal data. Your query is not logged with PII.
            </p>
          </div>
        </div>
      </main>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
