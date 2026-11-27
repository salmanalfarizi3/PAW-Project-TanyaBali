import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import { spawn } from 'child_process';
import { validChatPayload, validProductPayload } from '../fixtures/users';

const PORT = 3001;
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

describe('Integration Test - Chatbot, Produk API & Routing Utama', () => {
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

  it('GET / - harus merender halaman utama dengan status 200', async () => {
    const res = await request(baseUrl).get('/');
    expect(res.statusCode).toBe(200);
  });

  it('GET /referensi - harus merender halaman referensi dengan status 200', async () => {
    const res = await request(baseUrl).get('/referensi');
    expect(res.statusCode).toBe(200);
  });

  it('GET /api/status - harus mengembalikan status API 200', async () => {
    const res = await request(baseUrl).get('/api/status');
    expect(res.statusCode).toBe(200);
  });

  it('GET /chatbot - harus memblokir akses tanpa login (redirect/401)', async () => {
    const res = await request(baseUrl).get('/chatbot');
    expect([302, 401, 403]).toContain(res.statusCode);
  });

  it('POST /api/chatbot - harus menolak request tanpa autentikasi session', async () => {
    const res = await request(baseUrl)
      .post('/api/chatbot')
      .send(validChatPayload);

    expect([302, 401, 403]).toContain(res.statusCode);
  });

  it('GET /api/conversations - harus menolak request tanpa autentikasi session', async () => {
    const res = await request(baseUrl).get('/api/conversations');
    expect([302, 401, 403]).toContain(res.statusCode);
  });

  it('POST /api/produk - harus menolak pembuatan produk tanpa autentikasi', async () => {
    const res = await request(baseUrl)
      .post('/api/produk')
      .send(validProductPayload);

    expect([302, 401, 403]).toContain(res.statusCode);
  });

  it('GET /route-tidak-ada - harus mengembalikan halaman error 404', async () => {
    const res = await request(baseUrl).get('/route-yang-tidak-tersedia-404');
    expect(res.statusCode).toBe(404);
  });
});