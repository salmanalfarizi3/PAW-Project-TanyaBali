
const productModel = require('../models/productModel');
const userModel = require('../models/userModel');
const knowledgeModel = require('../models/knowledgeModel');
const telegramService = require('../services/telegramService');

const validJenis = ['wisata', 'kuliner'];

function cekJenis(jenis) {
    return validJenis.includes(jenis);
}

// Escape karakter HTML untuk Telegram
function escapeHTML(value) {
    return String(value || '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

// Mengirim notifikasi Telegram
async function kirimNotifikasiTelegram(pesan) {
    try {
        await telegramService.sendMessage(pesan);
    } catch (error) {
        console.error(
            'Notifikasi Telegram gagal:',
            error.message
        );
    }
}

// Nama admin yang sedang login
function namaAdmin(req) {
    return escapeHTML(req.session.user?.name || 'Admin');
}

// ===================================
// DASHBOARD ADMIN
// ===================================

exports.dashboard = async (req, res, next) => {
    try {
        const products = await productModel.getAllProducts();

        res.render('admin/dashboard', {
            title: 'Dashboard Admin — TanyaBali',
            user: req.session.user,
            totalProducts: products.length,
            totalWisata: products.filter(p => p.jenis === 'wisata').length,
            totalKuliner: products.filter(p => p.jenis === 'kuliner').length
        });
    } catch (err) {
        next(err);
    }
};

// ===================================
// CRUD WISATA DAN KULINER
// ===================================

// Daftar wisata atau kuliner
exports.list = async (req, res, next) => {
    try {
        const jenis = req.params.jenis;

        if (!cekJenis(jenis)) {
            return res.status(404).send('Jenis data tidak ditemukan.');
        }

        const products = await productModel.getProductsByJenis(jenis);

        res.render('admin/products', {
            title: `Kelola ${jenis} — TanyaBali`,
            jenis,
            products,
            user: req.session.user
        });
    } catch (err) {
        next(err);
    }
};

// Form tambah
exports.createForm = (req, res) => {
    const jenis = req.params.jenis;

    if (!cekJenis(jenis)) {
        return res.status(404).send('Jenis data tidak ditemukan.');
    }

    res.render('admin/product-form', {
        title: `Tambah ${jenis} — TanyaBali`,
        jenis,
        product: null,
        user: req.session.user
    });
};

// Simpan data baru
exports.create = async (req, res, next) => {
    try {
        const jenis = req.params.jenis;

        if (!cekJenis(jenis)) {
            return res.status(404).send('Jenis data tidak ditemukan.');
        }

        const name = String(req.body.name || '').trim();
        const category = String(req.body.category || '').trim();
        const description = String(req.body.description || '').trim();
        const price = Number(req.body.price);

        if (
            !name || name.length > 180 ||
            !category || category.length > 120 ||
            !Number.isFinite(price) || price < 0 ||
            price > 1000000000
        ) {
            return res.status(400).send(
                'Data tidak valid. Periksa kembali formulir.'
            );
        }

        await productModel.createProduct({
            name,
            jenis,
            category,
            price,
            description
        });

        await kirimNotifikasiTelegram(
            `🎉 <b>Data ${jenis.toUpperCase()} Baru Ditambahkan!</b>\n\n` +
            `📌 Nama: ${escapeHTML(name)}\n` +
            `📂 Kategori: ${escapeHTML(category)}\n` +
            `👤 Admin: ${namaAdmin(req)}\n` +
            `✅ Status: Berhasil ditambahkan\n\n` +
            'TanyaBali Admin Notification'
        );

        res.redirect(`/admin/${jenis}`);
    } catch (err) {
        next(err);
    }
};

// Form edit
exports.editForm = async (req, res, next) => {
    try {
        const { jenis, id } = req.params;

        if (!cekJenis(jenis) || !/^\d+$/.test(id)) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        const product = await productModel.getProductById(id);

        if (!product || product.jenis !== jenis) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        res.render('admin/product-form', {
            title: `Edit ${jenis} — TanyaBali`,
            jenis,
            product,
            user: req.session.user
        });
    } catch (err) {
        next(err);
    }
};

// Simpan perubahan
exports.update = async (req, res, next) => {
    try {
        const { jenis, id } = req.params;

        if (!cekJenis(jenis) || !/^\d+$/.test(id)) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        const name = String(req.body.name || '').trim();
        const category = String(req.body.category || '').trim();
        const description = String(req.body.description || '').trim();
        const price = Number(req.body.price);

        if (
            !name || name.length > 180 ||
            !category || category.length > 120 ||
            !Number.isFinite(price) || price < 0 ||
            price > 1000000000
        ) {
            return res.status(400).send(
                'Data tidak valid. Periksa kembali formulir.'
            );
        }

        const existing = await productModel.getProductById(id);

        if (!existing || existing.jenis !== jenis) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        await productModel.updateProduct(id, {
            name,
            jenis,
            category,
            price,
            description
        });

        await kirimNotifikasiTelegram(
            `✏️ <b>Data ${jenis.toUpperCase()} Diperbarui!</b>\n\n` +
            `📌 Nama: ${escapeHTML(name)}\n` +
            `📂 Kategori: ${escapeHTML(category)}\n` +
            `👤 Admin: ${namaAdmin(req)}\n` +
            `✅ Status: Berhasil diperbarui\n\n` +
            'TanyaBali Admin Notification'
        );

        res.redirect(`/admin/${jenis}`);
    } catch (err) {
        next(err);
    }
};

// Hapus data
exports.remove = async (req, res, next) => {
    try {
        const { jenis, id } = req.params;

        if (!cekJenis(jenis) || !/^\d+$/.test(id)) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        const existing = await productModel.getProductById(id);

        if (!existing || existing.jenis !== jenis) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        await productModel.deleteProduct(id);

        await kirimNotifikasiTelegram(
            `🗑️ <b>Data ${jenis.toUpperCase()} Dihapus!</b>\n\n` +
            `📌 Nama: ${escapeHTML(existing.name)}\n` +
            `📂 Kategori: ${escapeHTML(existing.category)}\n` +
            `👤 Admin: ${namaAdmin(req)}\n` +
            `✅ Status: Berhasil dihapus\n\n` +
            'TanyaBali Admin Notification'
        );

        res.redirect(`/admin/${jenis}`);
    } catch (err) {
        next(err);
    }
};

// ===================================
// MANAJEMEN PENGGUNA
// ===================================

exports.users = async (req, res, next) => {
    try {
        const users = await userModel.getAllUsers();

        res.render('admin/users', {
            title: 'Manajemen Pengguna — TanyaBali',
            users,
            user: req.session.user
        });
    } catch (err) {
        next(err);
    }
};

// ===================================
// MANAJEMEN PENGETAHUAN CHATBOT
// ===================================

// Menampilkan seluruh pengetahuan
exports.knowledgeList = async (req, res, next) => {
    try {
        const knowledge = await knowledgeModel.getAll();

        res.render('admin/knowledge', {
            title: 'Manajemen Pengetahuan Chatbot — TanyaBali',
            knowledge,
            user: req.session.user
        });
    } catch (err) {
        next(err);
    }
};

// Form tambah pengetahuan
exports.knowledgeCreateForm = (req, res) => {
    res.render('admin/knowledge-form', {
        title: 'Tambah Pengetahuan Chatbot — TanyaBali',
        item: null,
        user: req.session.user,
        formAction: '/admin/knowledge'
    });
};

// Menyimpan pengetahuan baru
exports.knowledgeCreate = async (req, res, next) => {
    try {
        const name = String(req.body.name || '').trim();
        const category = String(req.body.category || '').trim();
        const description = String(req.body.description || '').trim();
        const keywords = String(req.body.keywords || '').trim();

        if (
            !name || name.length > 180 ||
            !category || category.length > 120 ||
            !description
        ) {
            return res.status(400).send(
                'Nama, kategori, dan deskripsi wajib diisi.'
            );
        }

        await knowledgeModel.create({
            name,
            category,
            description,
            keywords,
            is_active: req.body.is_active === 'on'
        });

        await kirimNotifikasiTelegram(
            '🤖 <b>Pengetahuan Chatbot Ditambahkan!</b>\n\n' +
            `📌 Nama: ${escapeHTML(name)}\n` +
            `📂 Kategori: ${escapeHTML(category)}\n` +
            `👤 Admin: ${namaAdmin(req)}\n` +
            '✅ Status: Berhasil ditambahkan\n\n' +
            'TanyaBali Admin Notification'
        );

        res.redirect('/admin/knowledge');
    } catch (err) {
        next(err);
    }
};

// Form edit pengetahuan
exports.knowledgeEditForm = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!/^\d+$/.test(id)) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        const item = await knowledgeModel.getById(id);

        if (!item) {
            return res.status(404).send(
                'Data pengetahuan tidak ditemukan.'
            );
        }

        res.render('admin/knowledge-form', {
            title: 'Edit Pengetahuan Chatbot — TanyaBali',
            item,
            user: req.session.user,
            formAction: `/admin/knowledge/${item.id}/edit`
        });
    } catch (err) {
        next(err);
    }
};

// Memperbarui pengetahuan
exports.knowledgeUpdate = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!/^\d+$/.test(id)) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        const name = String(req.body.name || '').trim();
        const category = String(req.body.category || '').trim();
        const description = String(req.body.description || '').trim();
        const keywords = String(req.body.keywords || '').trim();

        if (
            !name || name.length > 180 ||
            !category || category.length > 120 ||
            !description
        ) {
            return res.status(400).send(
                'Nama, kategori, dan deskripsi wajib diisi.'
            );
        }

        const updated = await knowledgeModel.update(id, {
            name,
            category,
            description,
            keywords,
            is_active: req.body.is_active === 'on'
        });

        if (!updated) {
            return res.status(404).send(
                'Data pengetahuan tidak ditemukan.'
            );
        }

        await kirimNotifikasiTelegram(
            '✏️ <b>Pengetahuan Chatbot Diperbarui!</b>\n\n' +
            `📌 Nama: ${escapeHTML(name)}\n` +
            `📂 Kategori: ${escapeHTML(category)}\n` +
            `👤 Admin: ${namaAdmin(req)}\n` +
            '✅ Status: Berhasil diperbarui\n\n' +
            'TanyaBali Admin Notification'
        );

        res.redirect('/admin/knowledge');
    } catch (err) {
        next(err);
    }
};

// Menghapus pengetahuan
exports.knowledgeDelete = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!/^\d+$/.test(id)) {
            return res.status(404).send('Data tidak ditemukan.');
        }

        const deleted = await knowledgeModel.delete(id);

        if (!deleted) {
            return res.status(404).send(
                'Data pengetahuan tidak ditemukan.'
            );
        }

        await kirimNotifikasiTelegram(
            '🗑️ <b>Pengetahuan Chatbot Dihapus!</b>\n\n' +
            `🆔 ID: ${escapeHTML(id)}\n` +
            `👤 Admin: ${namaAdmin(req)}\n` +
            '✅ Status: Berhasil dihapus\n\n' +
            'TanyaBali Admin Notification'
        );

        res.redirect('/admin/knowledge');
    } catch (err) {
        next(err);
    }
};
