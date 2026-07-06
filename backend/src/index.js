require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');
const authRoutes = require('./routes/auth');
const walletRoutes = require('./routes/wallet');
const adminRoutes = require('./routes/admin');
const { securityHeaders, authLimiter, apiLimiter, credentialLimiter, auditLogger } = require('./middleware/security');

const app = express();
const PORT = process.env.PORT || 5000;

// Global security
app.use(securityHeaders);
app.use(auditLogger);
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '1mb' }));

// Per-route rate limiting
app.use('/api/auth', authLimiter);
app.use('/api', apiLimiter);
app.use('/api/credentials', credentialLimiter);

// Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

// 404 handler
app.use((req, res) => res.status(404).json({ error: 'Resource not found' }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(JSON.stringify({ error: err.message, stack: err.stack }));
  res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Backend v2.0 running on http://localhost:${PORT}`);
    console.log(`Security: helmet | rate-limit | audit-log | CORS`);
  });
}

start();
