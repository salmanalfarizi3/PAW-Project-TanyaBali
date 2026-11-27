import { describe, it, expect, vi, afterEach } from 'vitest';
import { validUser, emptyChatPayload } from '../../fixtures/users';

const chatbot = require('../../../services/chatbotService');
const conversations = require('../../../models/conversationModel');
const chatController = require('../../../controllers/chatController');

function createMockRes() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
    render: vi.fn().mockReturnThis()
  };
}

describe('Unit Test - chatController', () => {
  const mockSession = { user: validUser };

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('page - harus merender halaman chatbot dengan daftar percakapan user', async () => {
    const mockItems = [{ id: 1, title: 'Wisata Ubud' }];
    vi.spyOn(conversations, 'listByUser').mockResolvedValue(mockItems);

    const req = { session: mockSession };
    const res = createMockRes();
    const next = vi.fn();

    await chatController.page(req, res, next);

    expect(conversations.listByUser).toHaveBeenCalledWith(validUser.id);
    expect(res.render).toHaveBeenCalledWith('chatbot', {
      title: 'Tanya AI — TanyaBali',
      conversations: mockItems
    });
  });

  it('list - harus mengembalikan JSON daftar percakapan user', async () => {
    const mockItems = [{ id: 1, title: 'Pantai Sanur' }];
    vi.spyOn(conversations, 'listByUser').mockResolvedValue(mockItems);

    const req = { session: mockSession };
    const res = createMockRes();

    await chatController.list(req, res);

    expect(res.json).toHaveBeenCalledWith({
      status: 'success',
      data: mockItems
    });
  });

  it('create - harus membuat percakapan baru dengan status 201', async () => {
    const created = { id: 5, title: 'Rencana Liburan' };
    vi.spyOn(conversations, 'createConversation').mockResolvedValue(created);

    const req = { session: mockSession, body: { title: 'Rencana Liburan' } };
    const res = createMockRes();

    await chatController.create(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      status: 'success',
      data: created
    });
  });

  it('messages - harus mengembalikan 404 jika percakapan tidak ditemukan', async () => {
    vi.spyOn(conversations, 'findById').mockResolvedValue(null);

    const req = { session: mockSession, params: { id: '999' } };
    const res = createMockRes();

    await chatController.messages(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Percakapan tidak ditemukan.'
    });
  });

  it('rename - harus mengembalikan 400 jika judul kosong', async () => {
    const req = { session: mockSession, params: { id: '1' }, body: { title: '   ' } };
    const res = createMockRes();

    await chatController.rename(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('remove - harus menghapus percakapan dan mengembalikan status success', async () => {
    vi.spyOn(conversations, 'remove').mockResolvedValue({ id: 1 });

    const req = { session: mockSession, params: { id: '1' } };
    const res = createMockRes();

    await chatController.remove(req, res);

    expect(res.json).toHaveBeenCalledWith({
      status: 'success',
      message: 'Percakapan berhasil dihapus.'
    });
  });

  it('ask - harus mengembalikan 400 jika pesan kosong', async () => {
    const req = { session: mockSession, body: emptyChatPayload };
    const res = createMockRes();

    await chatController.ask(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      message: 'Pertanyaan wajib diisi dan maksimal 1.000 karakter.'
    });
  });

  it('ask - harus memproses pertanyaan valid, memanggil AI, dan menyimpan riwayat', async () => {
    vi.spyOn(conversations, 'createConversation').mockResolvedValue({
      id: 10,
      title: 'Rekomendasi pantai di Bali'
    });
    vi.spyOn(conversations, 'listMessages').mockResolvedValue([]);
    vi.spyOn(chatbot, 'reply').mockResolvedValue({
      answer: 'Pantai Virgin Beach sangat indah dan tenang.',
      source: 'gemini'
    });
    vi.spyOn(conversations, 'addMessage').mockResolvedValue({});

    const req = { session: mockSession, body: { message: 'Rekomendasi pantai di Bali' } };
    const res = createMockRes();

    await chatController.ask(req, res);

    expect(chatbot.reply).toHaveBeenCalledWith('Rekomendasi pantai di Bali', { history: [] });
    expect(conversations.addMessage).toHaveBeenCalledTimes(2);
    expect(res.json).toHaveBeenCalledWith({
      status: 'success',
      conversationId: 10,
      title: 'Rekomendasi pantai di Bali',
      answer: 'Pantai Virgin Beach sangat indah dan tenang.',
      source: 'gemini'
    });
  });
});