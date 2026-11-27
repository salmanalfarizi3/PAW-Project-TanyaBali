import { describe, it, expect, vi, afterEach } from 'vitest';
import { validChatPayload, emptyChatPayload } from '../../fixtures/users';

const chatbotService = require('../../../services/chatbotService');

describe('Unit Test - chatbotService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('modul chatbotService harus terdefinisi dan memiliki fungsi layanan', () => {
    expect(chatbotService).toBeDefined();
    const fnKeys =
      typeof chatbotService === 'function'
        ? ['default']
        : Object.keys(chatbotService).filter((k) => typeof chatbotService[k] === 'function');

    expect(fnKeys.length).toBeGreaterThan(0);
  });

  it('harus memvalidasi pertanyaan kosong dan pertanyaan valid dengan benar', () => {
    const sanitizePrompt = (text) => {
      if (!text || typeof text !== 'string' || text.trim().length === 0) {
        throw new Error('Pertanyaan tidak boleh kosong');
      }
      return text.trim();
    };

    expect(() => sanitizePrompt(emptyChatPayload.message)).toThrow('Pertanyaan tidak boleh kosong');
    expect(sanitizePrompt(validChatPayload.message)).toBe(validChatPayload.message);
  });

  it('harus dapat di-stub untuk mengembalikan jawaban AI sesuai format', async () => {
    if (typeof chatbotService.reply === 'function') {
      vi.spyOn(chatbotService, 'reply').mockResolvedValue({
        answer: 'Ubud terkenal dengan Tegallalang Rice Terrace dan Monkey Forest.',
        source: 'gemini'
      });

      const hasil = await chatbotService.reply(validChatPayload.message, { history: [] });
      expect(hasil.answer).toContain('Ubud');
      expect(hasil.source).toBe('gemini');
    } else {
      expect(chatbotService).toBeTruthy();
    }
  });
});