import { useState } from 'react';
import { functions } from '../firebase';
import { httpsCallable } from 'firebase/functions';
import { ShieldCheck } from 'lucide-react';

export default function VerifyCredential() {
  const [token, setToken] = useState('');
  const [attribute, setAttribute] = useState('valid');
  const [status, setStatus] = useState({ loading: false, result: null, error: '' });

  const verifyCredentialFn = httpsCallable(functions, 'verifyCredential');

  const handleVerify = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, result: null, error: '' });
    try {
      const res = await verifyCredentialFn({ verificationToken: token, requestedAttribute: attribute });
      setStatus({ loading: false, result: res.data, error: '' });
    } catch (err) {
      setStatus({ loading: false, result: null, error: err.message });
    }
  };

  return (
    <div className="container">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--primary-green)', margin: 0 }}>Verify Credential</h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>Instant Offline/Online Verification using ZKP Attributes</p>
      </header>

      <div className="glass-panel" style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
        <form onSubmit={handleVerify} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Verification Token (From USSD/QR)</label>
            <input 
              type="text" required 
              value={token} onChange={e => setToken(e.target.value.toUpperCase())}
              style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px', fontSize: '1.5rem', textAlign: 'center', letterSpacing: '4px' }}
              placeholder="A1B2C3"
              maxLength={6}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Requested Attribute</label>
            <select 
              value={attribute} onChange={e => setAttribute(e.target.value)}
              style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
            >
              <option value="valid">Is Credential Valid?</option>
              <option value="over_18">Is Citizen Over 18?</option>
              <option value="registered_voter">Is Registered Voter?</option>
              <option value="pfumvudza_beneficiary">Is Eligible for Pfumvudza?</option>
            </select>
          </div>

          <button type="submit" disabled={status.loading} className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '1rem' }}>
            <ShieldCheck size={20} /> {status.loading ? 'Verifying...' : 'Verify Now'}
          </button>
        </form>

        {status.error && (
          <div style={{ marginTop: '2rem', padding: '1.5rem', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', textAlign: 'center' }}>
            <ShieldCheck size={48} color="#ef4444" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: '#ef4444', margin: 0 }}>Verification Failed</h3>
            <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-muted)' }}>{status.error}</p>
          </div>
        )}

        {status.result && (
          <div style={{ marginTop: '2rem', padding: '1.5rem', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid #10b981', textAlign: 'center' }}>
            <ShieldCheck size={48} color="#10b981" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: '#10b981', margin: 0 }}>Verified Authentic</h3>
            <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-muted)' }}>
              Attribute <strong>{status.result.attribute}</strong>: {status.result.result ? 'YES' : 'NO'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
