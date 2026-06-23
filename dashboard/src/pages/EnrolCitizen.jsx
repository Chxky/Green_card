import { useState } from 'react';
import { functions } from '../firebase';
import { httpsCallable } from 'firebase/functions';
import { UserPlus, Fingerprint, Camera } from 'lucide-react';

export default function EnrolCitizen() {
  const [formData, setFormData] = useState({
    nationalId: '', fullName: '', dateOfBirth: '', phoneNumber: ''
  });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const enrolCitizenFn = httpsCallable(functions, 'enrolCitizen');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: '', error: '' });
    try {
      // Mock biometric hash for the MVP
      const biometricHash = "a4c28f9e...mockhash"; 
      
      const res = await enrolCitizenFn({ ...formData, biometricHash });
      setStatus({ loading: false, success: `Success! Citizen enrolled. DIN: ${res.data.din}`, error: '' });
      setFormData({ nationalId: '', fullName: '', dateOfBirth: '', phoneNumber: '' });
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message });
    }
  };

  return (
    <div className="container">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--primary-green)', margin: 0 }}>Enrol Citizen</h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>Capture demographics and biometrics</p>
      </header>

      <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px' }}>
        {status.error && <div style={{ color: '#ef4444', marginBottom: '1rem' }}>{status.error}</div>}
        {status.success && <div style={{ color: '#10b981', marginBottom: '1rem' }}>{status.success}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>National ID Number</label>
            <input 
              type="text" required 
              value={formData.nationalId} onChange={e => setFormData({...formData, nationalId: e.target.value})}
              style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
              placeholder="e.g. 63-1234567A89"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Full Name</label>
            <input 
              type="text" required 
              value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})}
              style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Date of Birth</label>
              <input 
                type="date" required 
                value={formData.dateOfBirth} onChange={e => setFormData({...formData, dateOfBirth: e.target.value})}
                style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Phone Number</label>
              <input 
                type="tel" required 
                value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
                placeholder="+263..."
              />
            </div>
          </div>

          {/* Biometrics Stub */}
          <div style={{ border: '1px dashed var(--border-color)', padding: '1.5rem', borderRadius: '8px', textAlign: 'center', background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1rem' }}>
              <div style={{ color: 'var(--text-muted)' }}><Fingerprint size={48} /><p>Fingerprint</p></div>
              <div style={{ color: 'var(--text-muted)' }}><Camera size={48} /><p>Facial Scan</p></div>
            </div>
            <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--primary-green)' }}>
              Capture Biometrics (Mock)
            </button>
          </div>

          <button type="submit" disabled={status.loading} className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
            <UserPlus size={18} /> {status.loading ? 'Enrolling...' : 'Enrol Citizen'}
          </button>
        </form>
      </div>
    </div>
  );
}
