import { beforeAll, afterEach, vi } from 'vitest';

beforeAll(() => {
  process.env.NODE_ENV = 'test';
  process.env.SESSION_SECRET = 'test-secret-tanyabali';
  process.env.GEMINI_API_KEY = 'dummy-gemini-api-key-for-testing';
});

afterEach(() => {
  vi.clearAllMocks();
});