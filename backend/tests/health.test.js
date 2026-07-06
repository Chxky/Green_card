const request = require('supertest');
const express = require('express');

const app = express();
app.use(express.json());
app.use('/api', require('../src/routes/api'));

describe('GET /api/health', () => {
  it('returns ok status with timestamp', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.timestamp).toBeDefined();
  });
});
