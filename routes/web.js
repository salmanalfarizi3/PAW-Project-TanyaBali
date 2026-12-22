
const express = require('express');
const router = express.Router();

const mainController = require('../controllers/mainController');
const authController = require('../controllers/authController');
const chatController = require('../controllers/chatController');
const adminController = require('../controllers/adminController');

const {
    requireAuth,
    requireAdmin,
    redirectIfAuth
} = require('../middlewares/authMiddleware');

// ===================================
// HALAMAN UTAMA
// ===================================
router.get('/', mainController.getHome);
router.get('/referensi', mainController.getLandingPage);

// ===================================
// LOGIN DAN REGISTER
// ===================================
router.get('/login', redirectIfAuth, authController.loginPage);
router.post('/login', redirectIfAuth, authController.login);

router.get('/register', redirectIfAuth, authController.registerPage);
router.post('/register', redirectIfAuth, authController.register);

router.post('/logout', requireAuth, authController.logout);

// ===================================
// CHATBOT
// ===================================
router.get('/chatbot', requireAuth, chatController.page);
router.post('/api/chatbot', requireAuth, chatController.ask);

// ===================================
// RIWAYAT PERCAKAPAN
// ===================================
router.get('/api/conversations', requireAuth, chatController.list);
router.post('/api/conversations', requireAuth, chatController.create);
router.get('/api/conversations/:id/messages', requireAuth, chatController.messages);
router.patch('/api/conversations/:id', requireAuth, chatController.rename);
router.delete('/api/conversations/:id', requireAuth, chatController.remove);

// ===================================
// API PRODUK - PUBLIK
// ===================================
router.get('/api/status', mainController.getStatusAPI);
router.get('/api/produk', mainController.getProductsAPI);
router.get('/api/produk/:id', mainController.getProductByIdAPI);

// ===================================
// API PRODUK - KHUSUS ADMIN
// ===================================
router.post('/api/produk', requireAdmin, mainController.createProductAPI);
router.put('/api/produk/:id', requireAdmin, mainController.updateProductAPI);
router.delete('/api/produk/:id', requireAdmin, mainController.deleteProductAPI);

// ===================================
// INFORMASI TIKET
// ===================================
router.get('/info-tiket', requireAuth, mainController.getInfoTiket);


// ===================================
// DASHBOARD ADMIN
// ===================================
router.get('/admin', requireAdmin, adminController.dashboard);

// ===================================
// MANAJEMEN PENGGUNA
// ===================================
router.get('/admin/users', requireAdmin, adminController.users);

// ===================================
// MANAJEMEN PENGETAHUAN CHATBOT
// ===================================
router.get('/admin/knowledge', requireAdmin, adminController.knowledgeList);

router.get('/admin/knowledge/tambah', requireAdmin, adminController.knowledgeCreateForm);

router.post('/admin/knowledge', requireAdmin, adminController.knowledgeCreate);

router.get('/admin/knowledge/:id/edit', requireAdmin, adminController.knowledgeEditForm);

router.post('/admin/knowledge/:id/edit', requireAdmin, adminController.knowledgeUpdate);

router.post('/admin/knowledge/:id/hapus', requireAdmin, adminController.knowledgeDelete);

// ===================================
// CRUD WISATA DAN KULINER
// ===================================
router.get('/admin/:jenis', requireAdmin, adminController.list);

router.get('/admin/:jenis/tambah', requireAdmin, adminController.createForm);

router.post('/admin/:jenis', requireAdmin, adminController.create);

router.get('/admin/:jenis/:id/edit', requireAdmin, adminController.editForm);

router.post('/admin/:jenis/:id/edit', requireAdmin, adminController.update);

router.post('/admin/:jenis/:id/hapus', requireAdmin, adminController.remove);

module.exports = router;
