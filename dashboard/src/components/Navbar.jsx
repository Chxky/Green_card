import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Shield, LogOut, User, LayoutDashboard, Fingerprint, BadgeCheck, Search, GraduationCap, ChevronDown } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/enrol', label: 'Enrol Citizen', icon: Fingerprint },
  { path: '/issue', label: 'Issue Credential', icon: BadgeCheck },
  { path: '/verify', label: 'Verify Credential', icon: Search },
  { path: '/security', label: 'Security', icon: Shield, adminOnly: true },
];

export default function Navbar() {
  const { user, logout, isDemo } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  const filteredItems = NAV_ITEMS.filter(item => !item.adminOnly || user?.role === 'admin');

  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', height: '64px', gap: '8px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#0f172a', flexShrink: 0 }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-green)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={18} style={{ color: '#FFB300' }} />
            </div>
            <span style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap' }}>ID Bridge</span>
          </Link>

          <div style={{ flex: 1 }} />

          <div className="desktop-nav" style={{ display: 'flex', gap: '2px' }}>
            {filteredItems.map(item => {
              const active = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path} style={{
                  display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '8px', textDecoration: 'none',
                  background: active ? 'rgba(0,100,0,0.08)' : 'transparent', color: active ? 'var(--primary-green)' : '#64748b',
                  fontWeight: active ? 600 : 400, fontSize: '0.85rem', transition: 'all 0.15s',
                }}>
                  <item.icon size={16} />
                  <span className="nav-label">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div style={{ position: 'relative' }}>
            <button onClick={() => setProfileOpen(!profileOpen)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: profileOpen ? 'rgba(0,0,0,0.03)' : 'transparent', cursor: 'pointer', fontSize: '0.85rem', color: '#0f172a' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.75rem', fontWeight: 600 }}>
                {user?.name?.charAt(0) || 'U'}
              </div>
              <span className="user-name">{user?.name || 'User'}</span>
              <ChevronDown size={14} style={{ color: '#94a3b8' }} />
            </button>

            {profileOpen && (
              <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', background: '#fff', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.12)', border: '1px solid var(--border-color)', minWidth: '200px', overflow: 'hidden', animation: 'fadeIn 0.15s ease', zIndex: 200 }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-color)' }}>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', margin: 0 }}>{user?.name}</p>
                  <p style={{ color: '#64748b', fontSize: '0.8rem', margin: '2px 0 0 0' }}>{user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}</p>
                  {isDemo && <span className="badge badge-gold" style={{ marginTop: '4px' }}>Demo</span>}
                </div>
                <div style={{ padding: '4px' }}>
                  <button onClick={() => { setProfileOpen(false); navigate('/security'); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '0.85rem', color: '#0f172a', borderRadius: '6px' }}>
                    <Shield size={16} /> Security Overview
                  </button>
                  <button onClick={() => { setProfileOpen(false); handleLogout(); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: '0.85rem', color: '#b91c1c', borderRadius: '6px' }}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mobile-nav" style={{ display: 'flex', padding: '0 16px 8px', gap: '4px', overflowX: 'auto' }}>
          {filteredItems.map(item => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} style={{
                display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderRadius: '8px', textDecoration: 'none', whiteSpace: 'nowrap',
                background: active ? 'rgba(0,100,0,0.08)' : 'transparent', color: active ? 'var(--primary-green)' : '#64748b',
                fontWeight: active ? 600 : 400, fontSize: '0.8rem', transition: 'all 0.15s', flexShrink: 0,
              }}>
                <item.icon size={14} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
      <style>{`
        @media (min-width: 768px) {
          .mobile-nav { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .nav-label { display: none; }
          .user-name { display: none; }
        }
      `}</style>
    </>
  );
}
