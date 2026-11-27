const validUser = {
  id: 1,
  name: 'Salman Alfarizi',
  username: 'salman',
  email: 'salman@tanyabali.id',
  password: 'Password123!',
  role: 'user'
};

const invalidUserInput = {
  name: '',
  username: '',
  email: 'format-email-salah',
  password: '123'
};

const validLoginPayload = {
  email: 'salman@tanyabali.id',
  password: 'Password123!'
};

const invalidLoginPayload = {
  email: '',
  password: ''
};

const validChatPayload = {
  message: 'Rekomendasi tempat wisata budaya di Ubud Bali',
  conversationId: 1
};

const emptyChatPayload = {
  message: '   '
};

const validProductPayload = {
  nama: 'Paket Tour Nusa Penida 1 Hari',
  harga: 450000,
  kategori: 'Wisata',
  deskripsi: 'Termasuk tiket fast boat PP dan transportasi lokal.'
};

module.exports = {
  validUser,
  invalidUserInput,
  validLoginPayload,
  invalidLoginPayload,
  validChatPayload,
  emptyChatPayload,
  validProductPayload
};