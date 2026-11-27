import { describe, it, expect, vi } from 'vitest';
const responseUtil = require('../../../utils/response');
const logger = require('../../../middlewares/loggerMiddleware');
const { requireAuth, redirectIfAuth } = require('../../../middlewares/authMiddleware');
const { validUser } = require('../../fixtures/users');

function createMockRes() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
    redirect: vi.fn().mockReturnThis(),
    on: vi.fn(),
    statusCode: 200
  };
}

describe('Unit Test - Utils & Middlewares', () => {
  it('modul response util harus terdefinisi dengan benar', () => {
    expect(responseUtil).toBeDefined();
    expect(typeof responseUtil === 'object' || typeof responseUtil === 'function').toBe(true);
  });

  it('loggerMiddleware harus memanggil next() saat request masuk', () => {
    const req = {
      method: 'GET',
      originalUrl: '/api/status',
      url: '/api/status',
      ip: '127.0.0.1',
      headers: {}
    };
    const res = createMockRes();
    const next = vi.fn();

    logger(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('requireAuth harus memanggil next() jika user sudah login di session', () => {
    const req = { session: { user: validUser }, path: '/chatbot' };
    const res = createMockRes();
    const next = vi.fn();

    requireAuth(req, res, next);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('requireAuth harus menolak akses jika user belum login', () => {
    const req = { session: {}, path: '/api/chatbot', headers: { accept: 'application/json' } };
    const res = createMockRes();
    const next = vi.fn();

    requireAuth(req, res, next);
    expect(next).not.toHaveBeenCalled();
    expect(res.status.mock.calls.length > 0 || res.redirect.mock.calls.length > 0).toBe(true);
  });

  it('redirectIfAuth harus mengalihkan user yang sudah login', () => {
    const req = { session: { user: validUser } };
    const res = createMockRes();
    const next = vi.fn();

    redirectIfAuth(req, res, next);
    expect(res.redirect).toHaveBeenCalled();
  });
});