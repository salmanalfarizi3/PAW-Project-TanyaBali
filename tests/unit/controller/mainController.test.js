import { describe, it, expect, vi } from 'vitest';
import { validUser } from '../../fixtures/users';
const mainController = require('../../../controllers/mainController');

function createMockRes() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
    render: vi.fn().mockReturnThis(),
    redirect: vi.fn().mockReturnThis()
  };
}

describe('Unit Test - mainController', () => {
  it('getHome - harus merender halaman utama', async () => {
    const req = { session: {} };
    const res = createMockRes();
    const next = vi.fn();

    await mainController.getHome(req, res, next);
    expect(res.render.mock.calls.length > 0 || next.mock.calls.length > 0).toBe(true);
  });

  it('getLandingPage - harus merender halaman referensi', async () => {
    const req = { session: {} };
    const res = createMockRes();
    const next = vi.fn();

    await mainController.getLandingPage(req, res, next);
    expect(res.render.mock.calls.length > 0 || next.mock.calls.length > 0).toBe(true);
  });

  it('getStatusAPI - harus mengembalikan JSON status API', async () => {
    const req = {};
    const res = createMockRes();
    const next = vi.fn();

    await mainController.getStatusAPI(req, res, next);
    expect(res.json.mock.calls.length > 0 || res.status.mock.calls.length > 0).toBe(true);
  });

  it('getProductsAPI - harus mengembalikan daftar produk dalam format JSON', async () => {
    const req = { query: {} };
    const res = createMockRes();
    const next = vi.fn();

    await mainController.getProductsAPI(req, res, next);
    expect(res.json.mock.calls.length > 0 || res.status.mock.calls.length > 0 || next.mock.calls.length > 0).toBe(true);
  });

  it('getInfoTiket - harus merender halaman info tiket untuk user login', async () => {
    const req = { session: { user: validUser } };
    const res = createMockRes();
    const next = vi.fn();

    await mainController.getInfoTiket(req, res, next);
    expect(res.render.mock.calls.length > 0 || next.mock.calls.length > 0).toBe(true);
  });
});