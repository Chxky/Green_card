import { useState } from 'react';
import { functions } from '../firebase';
import { httpsCallable } from 'firebase/functions';
import { FileBadge } from 'lucide-react';

export default function IssueCredential() {
  const [formData, setFormData] = useState({
    citizenId: '', credentialType: 'academic', title: '', description: '', expiryDate: ''
  });
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const issueCredentialFn = httpsCallable(functions, 'issueCredential');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: '', error: '' });
    try {
      // Mock cryptographically signed payload
      const signedPayload = "eyJhbG...mocksig";
      
      const res = await issueCredentialFn({ ...formData, signedPayload });
      setStatus({ loading: false, success: `Issued! Verification Token: ${res.data.verificationToken}`, error: '' });
      setFormData({ ...formData, title: '', description: '' });
    } catch (err) {
      setStatus({ loading: false, success: '', error: err.message });
    }
  };

  return (
    <div className="container">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--primary-green)', margin: 0 }}>Issue Credential</h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>Securely sign and attach documents to a citizen's vault</p>
      </header>

      <div className="glass-panel" style={{ padding: '2rem', maxWidth: '600px' }}>
        {status.error && <div style={{ color: '#ef4444', marginBottom: '1rem' }}>{status.error}</div>}
        {status.success && <div style={{ color: '#10b981', marginBottom: '1rem', padding: '1rem', background: 'rgba(16,185,129,0.1)', borderRadius: '8px' }}>{status.success}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Citizen Reference (Firestore ID for MVP)</label>
            <input 
              type="text" required 
              value={formData.citizenId} onChange={e => setFormData({...formData, citizenId: e.target.value})}
              style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Credential Type</label>
            <select 
              value={formData.credentialType} onChange={e => setFormData({...formData, credentialType: e.target.value})}
              style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
            >
              <option value="academic">Academic Certificate</option>
              <option value="professional_licence">Professional Licence</option>
              <option value="drivers_licence">Driver's Licence</option>
              <option value="vaccination">Vaccination Record</option>
              <option value="subsidy">Subsidy Entitlement</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Title</label>
            <input 
              type="text" required 
              value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
              style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
              placeholder="e.g., O-Level Certificate"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Description / Metadata</label>
            <textarea 
              rows="3"
              value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
              style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', borderRadius: '8px' }}
              placeholder="e.g., Passed 8 subjects including Math and English"
            />
          </div>

          <button type="submit" disabled={status.loading} className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
            <FileBadge size={18} /> {status.loading ? 'Signing & Issuing...' : 'Issue Credential'}
          </button>
        </form>
      </div>
    </div>
  );
}
