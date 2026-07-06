import { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Shield, Lock, Key, UserCheck, GraduationCap, ChevronRight } from 'lucide-react';
import { apiLogin } from '../api';

const PARTICLES = 30;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, demoLogin, isDemo } = useContext(AuthContext);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    const particles = Array.from({ length: PARTICLES }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 1,
      a: Math.random() * 0.3 + 0.1,
    }));

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.a})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiLogin(email, password);
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = (role) => {
    demoLogin(role);
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', position: 'relative', background: 'linear-gradient(135deg, #001a00 0%, #003300 30%, #004b00 60%, #001a00 100%)', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />

      {/* Decorative shapes */}
      <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,179,0,0.06), transparent 70%)', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '-15%', left: '-5%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(211,47,47,0.04), transparent 70%)', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', width: '100%', minHeight: '100vh' }}>
        {/* Left Panel - Branding */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '4rem', color: '#fff' }}>
          <div style={{ maxWidth: '520px', animation: 'fadeInUp 0.8s ease forwards' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '2rem' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Coat_of_arms_of_Zimbabwe.svg/120px-Coat_of_arms_of_Zimbabwe.svg.png" alt="Coat of Arms" style={{ height: '72px', filter: 'brightness(1.1)' }} />
              <div>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, lineHeight: 1.2 }}>Republic of<br />Zimbabwe</h1>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginTop: '4px', letterSpacing: '1px', textTransform: 'uppercase' }}>Official Credentials Vault</p>
              </div>
            </div>

            <h2 style={{ fontSize: '2.4rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '1.5rem' }}>
              National Digital<br />
              <span style={{ color: '#FFB300' }}>Identity Platform</span>
            </h2>

            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
              Biometric-anchored digital identity, tamper-proof credential issuance, and instant zero-knowledge verification for all citizens.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                <Shield size={20} style={{ color: '#FFB300', flexShrink: 0 }} />
                <span>End-to-end encryption &bullet; AES-256-GCM &bullet; SHA-3-256 hashing</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                <Lock size={20} style={{ color: '#FFB300', flexShrink: 0 }} />
                <span>Zero-Knowledge Proof verification &bullet; Privacy-preserving attribute queries</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                <Key size={20} style={{ color: '#FFB300', flexShrink: 0 }} />
                <span>Multi-party authorisation &bullet; Immutable blockchain-anchored hash ledger</span>
              </div>
            </div>

            <div style={{ marginTop: '3rem', padding: '1.25rem', borderRadius: '12px', background: 'rgba(255,179,0,0.08)', border: '1px solid rgba(255,179,0,0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <GraduationCap size={20} style={{ color: '#FFB300' }} />
                <span style={{ fontWeight: 600 }}>EduBridge Pilot Programme</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', margin: 0 }}>
                Ministry of Primary and Secondary Education &bull; ZIMSEC &bull; Digital Learner Passport
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div style={{ width: '440px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem', position: 'relative' }}>
          <div style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)', borderRadius: '20px', padding: '2.5rem', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', animation: 'slideUp 0.6s ease 0.2s both' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--primary-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <Shield size={28} style={{ color: '#FFB300' }} />
              </div>
              <h2 style={{ margin: 0, fontSize: '1.3rem', color: '#0f172a' }}>Authorised Access</h2>
              <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.85rem' }}>Sign in to the Official Credentials Vault</p>
            </div>

            {error && <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(211,47,47,0.08)', border: '1px solid rgba(211,47,47,0.2)', color: '#b91c1c', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>{error}</div>}

            {isDemo && (
              <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(255,179,0,0.1)', border: '1px solid rgba(255,179,0,0.3)', color: '#92400e', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <UserCheck size={16} /> Demo Mode — Data is simulated
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label className="input-label">Official Email</label>
              <input type="email" className="input-field" value={email} onChange={e => setEmail(e.target.value)} required autoFocus placeholder="you@idbridge.gov.zw" />

              <label className="input-label" style={{ marginTop: '8px' }}>Password</label>
              <input type="password" className="input-field" value={password} onChange={e => setPassword(e.target.value)} required placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;" />

              <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '12px', padding: '14px' }}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div style={{ position: 'relative', margin: '1.5rem 0', textAlign: 'center' }}>
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--border-color)' }} />
              <span style={{ position: 'relative', background: '#fff', padding: '0 12px', color: '#94a3b8', fontSize: '0.8rem' }}>or continue as</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button onClick={() => handleDemo('admin')} className="btn btn-gold" style={{ justifyContent: 'space-between', padding: '12px 16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Shield size={16} /> Demo Admin</span>
                <ChevronRight size={16} />
              </button>
              <button onClick={() => handleDemo('officer')} className="btn btn-ghost" style={{ justifyContent: 'space-between', padding: '12px 16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><UserCheck size={16} /> Demo Enrolment Officer</span>
                <ChevronRight size={16} />
              </button>
              <button onClick={() => handleDemo('issuer')} className="btn btn-ghost" style={{ justifyContent: 'space-between', padding: '12px 16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Key size={16} /> Demo Credential Issuer</span>
                <ChevronRight size={16} />
              </button>
            </div>

            <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#94a3b8', fontSize: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
              Need an account? <Link to="/register" style={{ color: 'var(--primary-green)', fontWeight: 500, textDecoration: 'none' }}>Register here</Link>
            </p>
            <p style={{ textAlign: 'center', margin: '8px 0 0 0', color: '#94a3b8', fontSize: '0.7rem' }}>
              Authorised personnel only &mdash; all access is monitored, logged, and audited
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
