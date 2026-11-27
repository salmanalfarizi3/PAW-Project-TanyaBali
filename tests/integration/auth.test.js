import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { spawn } from 'child_process';
import { invalidLoginPayload, invalidUserInput } from '../fixtures/users';

const PORT = 3000;
const baseUrl = `http://127.0.0.1:${PORT}`;
let serverProcess;

async function waitForServer(url, timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      await fetch(`${url}/api/status`);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
}

describe('Integration Test - Autentikasi (/login, /register, /logout)', () => {
  beforeAll(async () => {
    serverProcess = spawn('node', ['app.js'], {
      env: { ...process.env, PORT: String(PORT) },
      stdio: 'ignore'
    });
    await waitForServer(baseUrl);
  });

  afterAll(() => {
    if (serverProcess) {
      serverProcess.kill();
    }
  });

  it('GET /login - harus merender halaman login dengan status 200', async () => {
    const res = await request(baseUrl).get('/login');
    expect(res.statusCode).toBe(200);
  });

  it('GET /register - harus merender halaman register dengan status 200', async () => {
    const res = await request(baseUrl).get('/register');
    expect(res.statusCode).toBe(200);
  });

  it('POST /login - menolak login jika kredensial kosong/tidak valid', async () => {
    const res = await request(baseUrl)
      .post('/login')
      .send(invalidLoginPayload);

    expect([302, 400, 401, 422]).toContain(res.statusCode);
  });

  it('POST /register - menolak registrasi jika input tidak valid', async () => {
    const res = await request(baseUrl)
      .post('/register')
      .send(invalidUserInput);

    expect([302, 400, 422]).toContain(res.statusCode);
  });

  it('POST /logout - diblokir oleh requireAuth jika belum login', async () => {
    const res = await request(baseUrl).post('/logout');
    expect([302, 401, 403]).toContain(res.statusCode);
  });
});