import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Fingerprint, Shield, User, Calendar, Users, CheckCircle, AlertTriangle, Loader } from 'lucide-react';
import { apiEnrol } from '../api';

export default function EnrolCitizen() {
  const { isDemo } = useContext(AuthContext);
  const [form, setForm] = useState({ name: '', dob: '', idNumber: '', district: '', phone: '' });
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
      await new Promise(r => setTimeout(r, 1500));
      setSuccess(`Citizen ${form.name} enrolled successfully. Reference: DEMO-${Date.now().toString(36).toUpperCase()}`);
      setForm({ name: '', dob: '', idNumber: '', district: '', phone: '' });
      setSubmitting(false);
      return;
    }

    try {
      const data = await apiEnrol(form);
      setSuccess(`Citizen ${form.name} enrolled. Reference: ${data.id}`);
      setForm({ name: '', dob: '', idNumber: '', district: '', phone: '' });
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
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0,100,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Fingerprint size={24} style={{ color: 'var(--primary-green)' }} />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>Enrol Citizen</h1>
              <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Register a citizen in the National Digital Identity System</p>
            </div>
          </div>
        </div>

        <div className="glass-panel animate-fade-in-up" style={{ padding: '2rem', animationDelay: '0.1s' }}>
          {success && (
            <div style={{ padding: '14px', borderRadius: '8px', background: 'rgba(0,100,0,0.08)', border: '1px solid rgba(0,100,0,0.2)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary-green)' }}>
              <CheckCircle size={18} style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.85rem' }}>{success}</span>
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
                <label className="input-label">Full Name</label>
                <input name="name" type="text" className="input-field" value={form.name} onChange={handleChange} required placeholder="e.g. Tanaka Moyo" />
              </div>
              <div>
                <label className="input-label">Date of Birth</label>
                <input name="dob" type="date" className="input-field" value={form.dob} onChange={handleChange} required />
              </div>
              <div>
                <label className="input-label">National ID Number</label>
                <input name="idNumber" type="text" className="input-field" value={form.idNumber} onChange={handleChange} required placeholder="e.g. 63-123456A-78" />
              </div>
              <div>
                <label className="input-label">District</label>
                <input name="district" type="text" className="input-field" value={form.district} onChange={handleChange} required placeholder="e.g. Harare" />
              </div>
            </div>
            <div>
              <label className="input-label">Phone Number</label>
              <input name="phone" type="tel" className="input-field" value={form.phone} onChange={handleChange} required placeholder="+263 77 123 4567" />
            </div>

            <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setForm({ name: '', dob: '', idNumber: '', district: '', phone: '' })}>Reset</button>
              <button type="submit" disabled={submitting} className="btn btn-primary" style={{ minWidth: '160px' }}>
                {submitting ? <><Loader size={16} style={{ animation: 'spin 0.8s linear infinite' }} /> Processing...</> : <><Fingerprint size={16} /> Enrol Citizen</>}
              </button>
            </div>
          </form>
        </div>

        {/* Security Note */}
        <div className="animate-fade-in-up glass-panel" style={{ marginTop: '1rem', padding: '1rem', display: 'flex', alignItems: 'center', gap: '12px', animationDelay: '0.2s' }}>
          <Shield size={18} style={{ color: '#059669', flexShrink: 0 }} />
          <div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: '#64748b' }}>
              <strong style={{ color: '#0f172a' }}>Encryption Notice:</strong> All PII is encrypted at rest using AES-256-GCM with per-record keys. Biometric data is hashed with SHA-3-256 + unique salt.
            </p>
          </div>
        </div>
      </main>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
