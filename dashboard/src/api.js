const DEV_API = '';
const PROD_API = 'https://id-bridge-api.vercel.app';

const BASE = import.meta.env.PROD ? PROD_API : DEV_API;

export async function api(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export async function apiLogin(email, password) {
  return api('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function apiRegister(name, email, password) {
  return api('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

export async function apiEnrol(data) {
  return api('/api/enrol', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function apiIssueCredential(data) {
  return api('/api/credentials/issue', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function apiVerifyCredential(serialNumber) {
  return api(`/api/credentials/verify/${serialNumber}`);
}

export async function apiAdminStats() {
  return api('/api/admin/stats');
}

export async function apiAdminUsers() {
  return api('/api/admin/users');
}

export { BASE };
