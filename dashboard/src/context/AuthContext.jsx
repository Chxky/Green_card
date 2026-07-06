import { createContext, useState, useEffect, useCallback } from 'react';

const DEMO_USERS = {
  admin: { id: 'demo-admin-1', name: 'Tendai Mukanya', email: 'admin@idbridge.gov.zw', role: 'admin' },
  officer: { id: 'demo-officer-1', name: 'Chido Masuku', email: 'officer@idbridge.gov.zw', role: 'officer' },
  issuer: { id: 'demo-issuer-1', name: 'Takudzwa Sibanda', email: 'issuer@idbridge.gov.zw', role: 'issuer' },
};

function generateDemoToken(user) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({ userId: user.id, role: user.role, name: user.name, email: user.email, iat: Date.now() / 1000, exp: Date.now() / 1000 + 86400 }));
  const signature = btoa('demo-signature-' + Math.random().toString(36));
  return `${header}.${payload}.${signature}`;
}

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({ id: payload.userId, role: payload.role, name: payload.name, email: payload.email });
        setIsDemo(token.includes('demo-signature'));
      } catch {
        setToken(null);
        localStorage.removeItem('token');
        setIsDemo(false);
      }
    }
    setLoading(false);
  }, [token]);

  const login = useCallback((userData, jwtToken) => {
    localStorage.setItem('token', jwtToken);
    setToken(jwtToken);
    setUser(userData);
  }, []);

  const demoLogin = useCallback((role) => {
    const userData = DEMO_USERS[role] || DEMO_USERS.admin;
    const demoToken = generateDemoToken(userData);
    localStorage.setItem('token', demoToken);
    setToken(demoToken);
    setUser(userData);
    setIsDemo(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setIsDemo(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, demoLogin, isDemo }}>
      {children}
    </AuthContext.Provider>
  );
}
