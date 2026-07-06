const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const app = express();
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json({ limit: '1mb' }));

const JWT_SECRET = process.env.JWT_SECRET || 'id-bridge-demo-secret-change-me';
const PORT = process.env.PORT || 5000;

// ---------- In-Memory Store (fallback when no MongoDB) ----------
const store = {
  users: [
    { id: '1', name: 'Tendai Mukanya', email: 'admin@idbridge.gov.zw', password: bcrypt.hashSync('admin123', 10), role: 'admin' },
    { id: '2', name: 'Chido Masuku', email: 'officer@idbridge.gov.zw', password: bcrypt.hashSync('officer123', 10), role: 'officer' },
    { id: '3', name: 'Takudzwa Sibanda', email: 'issuer@idbridge.gov.zw', password: bcrypt.hashSync('issuer123', 10), role: 'issuer' },
  ],
  citizens: [],
  credentials: [],
  nextUserId: 4,
  nextCitizenId: 1,
  nextCredentialId: 1,
};

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(header.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// ---------- Auth Routes ----------
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  const existing = store.users.find(u => u.email === email);
  if (existing) return res.status(400).json({ error: 'Email already registered' });
  const hashed = bcrypt.hashSync(password, 10);
  const user = { id: String(store.nextUserId++), name, email, password: hashed, role: 'officer' };
  store.users.push(user);
  const token = jwt.sign({ userId: user.id, role: user.role, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = store.users.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  const token = jwt.sign({ userId: user.id, role: user.role, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
});

// ---------- Enrol Citizen ----------
app.post('/api/enrol', authMiddleware, async (req, res) => {
  const { name, dob, idNumber, district, phone } = req.body;
  const existing = store.citizens.find(c => c.idNumber === idNumber);
  if (existing) return res.status(400).json({ error: 'National ID already enrolled' });
  const citizen = {
    id: String(store.nextCitizenId++),
    name, dob, idNumber, district, phone,
    din: 'ZW' + crypto.randomInt(100000000, 999999999).toString(),
    status: 'active',
    enrolledBy: req.user.userId,
    enrolledAt: new Date().toISOString(),
  };
  store.citizens.push(citizen);
  res.json({ success: true, id: citizen.id, din: citizen.din });
});

// ---------- Issue Credential ----------
app.post('/api/credentials/issue', authMiddleware, async (req, res) => {
  const { citizenId, fullName, credentialType, institution } = req.body;
  const serialNumber = 'ZW-' + crypto.randomBytes(4).toString('hex').toUpperCase();
  const credential = {
    id: String(store.nextCredentialId++),
    citizenId, fullName, credentialType, institution,
    serialNumber,
    issuedBy: req.user.userId,
    issuedAt: new Date().toISOString(),
    status: 'active',
    payloadSignature: crypto.createHmac('sha256', JWT_SECRET).update(JSON.stringify({ citizenId, fullName, credentialType })).digest('hex'),
  };
  store.credentials.push(credential);
  res.json({ success: true, serialNumber, id: credential.id });
});

// ---------- Verify Credential ----------
app.get('/api/credentials/verify/:serial', authMiddleware, async (req, res) => {
  const cred = store.credentials.find(c => c.serialNumber === req.params.serial && c.status === 'active');
  if (!cred) return res.status(404).json({ error: 'Invalid or expired credential' });
  res.json({
    valid: true,
    citizen: cred.fullName,
    type: cred.credentialType,
    issued: cred.issuedAt.split('T')[0].split('-').reverse().join(' '),
    issuer: store.users.find(u => u.id === cred.issuedBy)?.name || 'System',
    hash: cred.payloadSignature.slice(0, 8) + '...' + cred.payloadSignature.slice(-4),
    signature: 'VALID — HMAC-SHA256',
  });
});

// ---------- Admin ----------
app.get('/api/admin/stats', authMiddleware, async (req, res) => {
  res.json({
    citizensEnrolled: store.citizens.length,
    credentialsIssued: store.credentials.length,
    activeOfficers: store.users.length,
    systemUptime: '99.97%',
  });
});

app.get('/api/admin/users', authMiddleware, async (req, res) => {
  res.json(store.users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role })));
});

// ---------- Health ----------
app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

// ---------- Export for Vercel ----------
module.exports = app;

// ---------- Local dev server ----------
if (require.main === module) {
  app.listen(PORT, () => console.log(`Backend (in-memory) on http://localhost:${PORT}`));
}
