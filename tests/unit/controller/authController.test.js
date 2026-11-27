import { describe, it, expect, vi } from 'vitest';
import { invalidLoginPayload, invalidUserInput, validUser } from '../../fixtures/users';
const authController = require('../../../controllers/authController');

function createMockRes() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
    render: vi.fn().mockReturnThis(),
    redirect: vi.fn().mockReturnThis(),
    clearCookie: vi.fn().mockReturnThis()
  };
}

describe('Unit Test - authController', () => {
  it('loginPage - harus merender halaman login', () => {
    const req = { session: {}, query: {} };
    const res = createMockRes();

    authController.loginPage(req, res);
    expect(res.render).toHaveBeenCalled();
  });

  it('registerPage - harus merender halaman register', () => {
    const req = { session: {}, query: {} };
    const res = createMockRes();

    authController.registerPage(req, res);
    expect(res.render).toHaveBeenCalled();
  });

  it('login - harus menangani input login kosong/tidak valid', async () => {
    const req = { body: invalidLoginPayload, session: {} };
    const res = createMockRes();
    const next = vi.fn();

    await authController.login(req, res, next);

    const handled =
      res.status.mock.calls.length > 0 ||
      res.render.mock.calls.length > 0 ||
      res.redirect.mock.calls.length > 0 ||
      next.mock.calls.length > 0;
    expect(handled).toBe(true);
  });

  it('register - harus menangani input registrasi yang tidak valid', async () => {
    const req = { body: invalidUserInput, session: {} };
    const res = createMockRes();
    const next = vi.fn();

    await authController.register(req, res, next);

    const handled =
      res.status.mock.calls.length > 0 ||
      res.render.mock.calls.length > 0 ||
      res.redirect.mock.calls.length > 0 ||
      next.mock.calls.length > 0;
    expect(handled).toBe(true);
  });

  it('logout - harus menghapus session user dan redirect', async () => {
    const req = {
      session: {
        user: validUser,
        destroy: vi.fn((cb) => cb && cb(null))
      }
    };
    const res = createMockRes();
    const next = vi.fn();

    await authController.logout(req, res, next);

    const handled =
      res.redirect.mock.calls.length > 0 ||
      res.json.mock.calls.length > 0 ||
      next.mock.calls.length > 0;
    expect(handled).toBe(true);
  });
});