const productModel = require('../models/productModel');

function sanitizeText(val) {
  return String(val || '').trim();
}

exports.getHome = async (req, res, next) => {
  try {
    let products = [];
    try {
      products = await productModel.getAllProducts();
    } catch (e) {
      console.warn('Database belum tersedia:', e.message);
    }
    res.render('index', { title: 'TanyaBali — Jelajahi Pulau Dewata', products });
  } catch (e) {
    next(e);
  }
};

exports.getLandingPage = (req, res) => res.render('referensi', { title: 'Tentang TanyaBali' });
exports.getStatusAPI = (req, res) => res.json({ status: 'success', message: 'API TanyaBali aktif' });

exports.getProductsAPI = async (req, res) => {
  try {
    res.json({ status: 'success', data: await productModel.getAllProducts() });
  } catch (e) {
    res.status(500).json({ status: 'error', message: 'Gagal mengambil data wisata.' });
  }
};

exports.getProductByIdAPI = async (req, res) => {
  try {
    const p = await productModel.getProductById(req.params.id);
    if (!p) return res.status(404).json({ status: 'error', message: 'Data tidak ditemukan.' });
    res.json({ status: 'success', data: p });
  } catch (e) {
    res.status(500).json({ status: 'error', message: 'Gagal mengambil data.' });
  }
};

exports.createProductAPI = async (req, res) => {
  try {
    const name = sanitizeText(req.body.name);
    const category = sanitizeText(req.body.category);
    const description = sanitizeText(req.body.description);
    const price = Number(req.body.price);

    if (!name || !category || req.body.price === undefined || req.body.price === '') {
      return res.status(400).json({ status: 'error', message: 'Nama, kategori/wilayah, dan harga wajib diisi.' });
    }
    if (name.length > 120 || category.length > 80) {
      return res.status(400).json({ status: 'error', message: 'Nama maksimal 120 karakter dan kategori maksimal 80 karakter.' });
    }
    if (!Number.isFinite(price) || price < 0 || price > 1000000000) {
      return res.status(400).json({ status: 'error', message: 'Harga harus berupa angka valid antara 0 hingga 1.000.000.000.' });
    }

    const data = await productModel.createProduct({ name, category, price, description });
    res.status(201).json({ status: 'success', message: 'Informasi berhasil ditambahkan.', data });
  } catch (e) {
    res.status(500).json({ status: 'error', message: 'Gagal menambahkan data.' });
  }
};

exports.updateProductAPI = async (req, res) => {
  try {
    const name = sanitizeText(req.body.name);
    const category = sanitizeText(req.body.category);
    const description = sanitizeText(req.body.description);
    const price = Number(req.body.price);

    if (!name || !category || !Number.isFinite(price) || price < 0 || price > 1000000000) {
      return res.status(400).json({ status: 'error', message: 'Input pembaruan tidak valid.' });
    }

    const data = await productModel.updateProduct(req.params.id, { name, category, price, description });
    if (!data) return res.status(404).json({ status: 'error', message: 'Data tidak ditemukan.' });
    res.json({ status: 'success', message: 'Informasi berhasil diperbarui.', data });
  } catch (e) {
    res.status(500).json({ status: 'error', message: 'Gagal memperbarui data.' });
  }
};

exports.deleteProductAPI = async (req, res) => {
  try {
    const data = await productModel.deleteProduct(req.params.id);
    if (!data) return res.status(404).json({ status: 'error', message: 'Data tidak ditemukan.' });
    res.json({ status: 'success', message: 'Informasi berhasil dihapus.', data });
  } catch (e) {
    res.status(500).json({ status: 'error', message: 'Gagal menghapus data.' });
  }
};

exports.getInfoTiket = async (req, res, next) => {
  try {
    const products = await productModel.getAllProducts();
    res.render('tiket-info', { title: 'Kelola Informasi — TanyaBali', products });
  } catch (e) {
    next(e);
  }
};