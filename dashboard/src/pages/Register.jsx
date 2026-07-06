import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Shield, User, Mail, Lock, ChevronRight, AlertTriangle, CheckCircle } from 'lucide-react';
import { apiRegister } from '../api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const data = await apiRegister(name, email, password);
      setSuccess('Account created successfully! Redirecting...');
      setTimeout(() => { login(data.user, data.token); navigate('/'); }, 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #001a00 0%, #003300 30%, #004b00 60%, #001a00 100%)', padding: '1rem' }}>
      <div style={{ width: '100%', maxWidth: '460px', animation: 'slideUp 0.6s ease' }}>
        <div style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)', borderRadius: '20px', padding: '2.5rem', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--primary-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
              <Shield size={28} style={{ color: '#FFB300' }} />
            </div>
            <h2 style={{ margin: 0, fontSize: '1.3rem', color: '#0f172a' }}>Register Account</h2>
            <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Official Credentials Vault — Republic of Zimbabwe</p>
          </div>

          {error && (
            <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(211,47,47,0.08)', border: '1px solid rgba(211,47,47,0.2)', color: '#b91c1c', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <AlertTriangle size={16} /> {error}
            </div>
          )}
          {success && (
            <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(0,100,0,0.08)', border: '1px solid rgba(0,100,0,0.2)', color: 'var(--primary-green)', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <CheckCircle size={16} /> {success}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label className="input-label"><User size={14} style={{ display: 'inline', marginRight: '4px' }} /> Full Name</label>
              <input type="text" className="input-field" value={name} onChange={e => setName(e.target.value)} required autoFocus placeholder="e.g. Tendai Mukanya" />
            </div>
            <div>
              <label className="input-label"><Mail size={14} style={{ display: 'inline', marginRight: '4px' }} /> Official Email</label>
              <input type="email" className="input-field" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@idbridge.gov.zw" />
            </div>
            <div>
              <label className="input-label"><Lock size={14} style={{ display: 'inline', marginRight: '4px' }} /> Password</label>
              <input type="password" className="input-field" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Min. 8 characters" minLength={8} />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '8px', padding: '14px' }}>
              {loading ? 'Creating account...' : <><User size={16} /> Create Account</>}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#94a3b8', fontSize: '0.85rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
            Already registered? <Link to="/login" style={{ color: 'var(--primary-green)', fontWeight: 500, textDecoration: 'none' }}>Sign in here</Link>
          </p>
        </div>
        <p style={{ textAlign: 'center', marginTop: '12px', color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>
          All access is monitored, logged, and audited. Unauthorised access is prohibited.
        </p>
      </div>
    </div>
  );
}
