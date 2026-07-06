import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { BadgeCheck, Shield, Fingerprint, CheckCircle, AlertTriangle, Loader, GraduationCap, BookOpen, Award } from 'lucide-react';
import { apiIssueCredential } from '../api';

export default function IssueCredential() {
  const { isDemo } = useContext(AuthContext);
  const [form, setForm] = useState({ citizenId: '', fullName: '', credentialType: 'Digital Learner Passport', institution: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    setSuccess(null);

    if (isDemo) {
      await new Promise(r => setTimeout(r, 1800));
      setSuccess(`Credential issued to ${form.fullName}. Serial: ZW-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
      setForm({ citizenId: '', fullName: '', credentialType: 'Digital Learner Passport', institution: '' });
      setSubmitting(false);
      return;
    }

    try {
      const data = await apiIssueCredential(form);
      setSuccess(`Credential issued: ${data.serialNumber}`);
      setForm({ citizenId: '', fullName: '', credentialType: 'Digital Learner Passport', institution: '' });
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
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,179,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BadgeCheck size={24} style={{ color: '#b87f00' }} />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>Issue Credential</h1>
              <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Generate a tamper-proof digital credential</p>
            </div>
          </div>
        </div>

        <div className="glass-panel animate-fade-in-up" style={{ padding: '2rem', animationDelay: '0.1s' }}>
          {success && (
            <div style={{ padding: '14px', borderRadius: '8px', background: 'rgba(0,100,0,0.08)', border: '1px solid rgba(0,100,0,0.2)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary-green)' }}>
              <CheckCircle size={18} style={{ flexShrink: 0 }} />
              <div>
                <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 500 }}>Credential Issued Successfully</p>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', opacity: 0.8 }}>{success}</p>
              </div>
            </div>
          )}
          {error && (
            <div style={{ padding: '14px', borderRadius: '8px', background: 'rgba(211,47,47,0.08)', border: '1px solid rgba(211,47,47,0.2)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: '#b91c1c', fontSize: '0.85rem' }}>
              <AlertTriangle size={18} style={{ flexShrink: 0 }} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', '@media (max-width: 500px)': { gridTemplateColumns: '1fr' } }}>
              <div>
                <label className="input-label">Citizen ID</label>
                <input name="citizenId" type="text" className="input-field" value={form.citizenId} onChange={handleChange} required placeholder="National ID number" />
              </div>
              <div>
                <label className="input-label">Full Name</label>
                <input name="fullName" type="text" className="input-field" value={form.fullName} onChange={handleChange} required placeholder="e.g. Tanaka Moyo" />
              </div>
              <div>
                <label className="input-label">Credential Type</label>
                <select name="credentialType" className="input-field" value={form.credentialType} onChange={handleChange}>
                  <option>Digital Learner Passport</option>
                  <option>National Identity Credential</option>
                  <option>Education Certificate</option>
                  <option>Professional Licence</option>
                </select>
              </div>
              <div>
                <label className="input-label">Institution</label>
                <input name="institution" type="text" className="input-field" value={form.institution} onChange={handleChange} required placeholder="e.g. Ministry of Education" />
              </div>
            </div>

            <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setForm({ citizenId: '', fullName: '', credentialType: 'Digital Learner Passport', institution: '' })}>Reset</button>
              <button type="submit" disabled={submitting} className="btn btn-gold" style={{ minWidth: '160px' }}>
                {submitting ? <><Loader size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> Issuing...</> : <><BadgeCheck size={16} /> Issue Credential</>}
              </button>
            </div>
          </form>
        </div>

        <div className="animate-fade-in-up glass-panel" style={{ marginTop: '1rem', padding: '1rem', display: 'flex', alignItems: 'center', gap: '12px', animationDelay: '0.2s' }}>
          <Award size={18} style={{ color: '#059669', flexShrink: 0 }} />
          <div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: '#64748b' }}>
              <strong style={{ color: '#0f172a' }}>Blockchain-Anchored:</strong> Each credential hash is anchored to the Algorand ledger for tamper-evident verification. SHA-3-256 integrity.
            </p>
          </div>
        </div>
      </main>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
