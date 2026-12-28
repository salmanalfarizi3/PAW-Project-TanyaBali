const chatbot = require('../services/chatbotService');
const conversations = require('../models/conversationModel');

const MAX_TITLE_LENGTH = 100;
const MAX_QUESTION_LENGTH = 1000;

/**
 * Menormalkan judul percakapan agar selalu berupa string aman dengan batas panjang.
 * @param {*} rawTitle - Judul mentah dari body request.
 * @param {string} [fallback='Percakapan baru'] - Nilai default jika kosong.
 * @returns {string} Judul yang sudah di-trim dan dipotong.
 */
function normalizeTitle(rawTitle, fallback = 'Percakapan baru') {
  const normalized = String(rawTitle || '').trim().slice(0, MAX_TITLE_LENGTH);
  return normalized || fallback;
}

/**
 * Mencatat error controller dan mengirim respons JSON error yang konsisten.
 * @param {import('express').Response} res - Objek response Express.
 * @param {string} context - Label konteks operasi untuk log.
 * @param {Error} error - Objek error yang tertangkap.
 * @param {string} fallbackMessage - Pesan default untuk klien.
 * @param {number} [defaultStatus=500] - Status HTTP bawaan.
 * @returns {import('express').Response}
 */
function handleJsonError(res, context, error, fallbackMessage, defaultStatus = 500) {
  console.error(`${context}:`, error && error.message ? error.message : error);
  const statusCode = (error && error.statusCode) || defaultStatus;

  return res.status(statusCode).json({
    status: 'error',
    message: statusCode !== 500 && error && error.message ? error.message : fallbackMessage
  });
}

/**
 * Merender halaman utama chatbot beserta daftar percakapan pengguna.
 * @param {import('express').Request} req - Objek request Express.
 * @param {import('express').Response} res - Objek response Express.
 * @param {import('express').NextFunction} next - Fungsi error middleware.
 * @returns {Promise<void>}
 */
exports.page = async (req, res, next) => {
  try {
    const items = await conversations.listByUser(req.session.user.id);

    res.render('chatbot', {
      title: 'Tanya AI — TanyaBali',
      conversations: items
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Mengambil daftar percakapan milik pengguna yang sedang login.
 * @param {import('express').Request} req - Objek request Express.
 * @param {import('express').Response} res - Objek response Express.
 * @returns {Promise<import('express').Response|void>}
 */
exports.list = async (req, res) => {
  try {
    const items = await conversations.listByUser(req.session.user.id);

    return res.json({
      status: 'success',
      data: items
    });
  } catch (error) {
    return handleJsonError(
      res,
      'List conversations',
      error,
      'Gagal mengambil riwayat percakapan.'
    );
  }
};

/**
 * Membuat percakapan baru untuk pengguna aktif.
 * @param {import('express').Request} req - Objek request Express.
 * @param {import('express').Response} res - Objek response Express.
 * @returns {Promise<import('express').Response|void>}
 */
exports.create = async (req, res) => {
  try {
    const title = normalizeTitle(req.body && req.body.title);
    const item = await conversations.createConversation(req.session.user.id, title);

    return res.status(201).json({
      status: 'success',
      data: item
    });
  } catch (error) {
    return handleJsonError(
      res,
      'Create conversation',
      error,
      'Gagal membuat percakapan baru.'
    );
  }
};

/**
 * Mengambil seluruh pesan pada percakapan milik pengguna.
 * @param {import('express').Request} req - Objek request Express.
 * @param {import('express').Response} res - Objek response Express.
 * @returns {Promise<import('express').Response|void>}
 */
exports.messages = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const conversation = await conversations.findById(req.params.id, userId);

    if (!conversation) {
      return res.status(404).json({
        status: 'error',
        message: 'Percakapan tidak ditemukan.'
      });
    }

    const data = await conversations.listMessages(conversation.id, userId);

    return res.json({
      status: 'success',
      data
    });
  } catch (error) {
    return handleJsonError(res, 'Get messages', error, 'Gagal mengambil pesan.');
  }
};

/**
 * Mengubah judul percakapan setelah validasi panjang karakter.
 * @param {import('express').Request} req - Objek request Express.
 * @param {import('express').Response} res - Objek response Express.
 * @returns {Promise<import('express').Response|void>}
 */
exports.rename = async (req, res) => {
  const title = String((req.body && req.body.title) || '').trim();

  if (!title || title.length > MAX_TITLE_LENGTH) {
    return res.status(400).json({
      status: 'error',
      message: 'Judul wajib diisi (maksimal 100 karakter).'
    });
  }

  try {
    const item = await conversations.rename(req.params.id, req.session.user.id, title);

    if (!item) {
      return res.status(404).json({
        status: 'error',
        message: 'Percakapan tidak ditemukan.'
      });
    }

    return res.json({
      status: 'success',
      data: item,
      message: 'Judul percakapan berhasil diubah.'
    });
  } catch (error) {
    return handleJsonError(
      res,
      'Rename conversation',
      error,
      'Gagal mengubah judul percakapan.'
    );
  }
};

/**
 * Menghapus percakapan milik pengguna.
 * @param {import('express').Request} req - Objek request Express.
 * @param {import('express').Response} res - Objek response Express.
 * @returns {Promise<import('express').Response|void>}
 */
exports.remove = async (req, res) => {
  try {
    const item = await conversations.remove(req.params.id, req.session.user.id);

    if (!item) {
      return res.status(404).json({
        status: 'error',
        message: 'Percakapan tidak ditemukan.'
      });
    }

    return res.json({
      status: 'success',
      message: 'Percakapan berhasil dihapus.'
    });
  } catch (error) {
    return handleJsonError(
      res,
      'Delete conversation',
      error,
      'Gagal menghapus percakapan.'
    );
  }
};

/**
 * Mengirim pertanyaan ke TanyaBali AI, menyimpan riwayat, lalu mengembalikan jawaban.
 * @param {import('express').Request} req - Objek request Express.
 * @param {import('express').Response} res - Objek response Express.
 * @returns {Promise<import('express').Response>}
 */
exports.ask = async (req, res) => {
  const question = String((req.body && req.body.message) || '').trim();

  if (!question || question.length > MAX_QUESTION_LENGTH) {
    return res.status(400).json({
      status: 'error',
      message: 'Pertanyaan wajib diisi dan maksimal 1.000 karakter.'
    });
  }

  const userId = req.session.user.id;

  try {
    let conversation;

    if (req.body && req.body.conversationId) {
      conversation = await conversations.findById(req.body.conversationId, userId);

      if (!conversation) {
        return res.status(404).json({
          status: 'error',
          message: 'Percakapan tidak ditemukan.'
        });
      }
    } else {
      conversation = await conversations.createConversation(userId, question.slice(0, 60));
    }

    const previousMessages = await conversations.listMessages(conversation.id, userId);
    const result = await chatbot.reply(question, { history: previousMessages });

    await conversations.addMessage(conversation.id, 'user', question);
    await conversations.addMessage(
      conversation.id,
      'assistant',
      result.answer,
      result.source || null
    );

    return res.json({
      status: 'success',
      conversationId: conversation.id,
      title: conversation.title,
      ...result
    });
  } catch (error) {
    return handleJsonError(
      res,
      'Chatbot error',
      error,
      'Chatbot sedang mengalami kendala. Silakan coba kembali.'
    );
  }
};