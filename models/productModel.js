
const db = require('../config/database');

module.exports = {
    // Mengambil semua data wisata dan kuliner
    async getAllProducts() {
        const q = await db.query(
            `SELECT id, name, jenis, category, price, description
             FROM produk
             ORDER BY id DESC`
        );

        return q.rows;
    },

    // Mengambil data berdasarkan jenis
    async getProductsByJenis(jenis) {
        const q = await db.query(
            `SELECT id, name, jenis, category, price, description
             FROM produk
             WHERE jenis = $1
             ORDER BY id DESC`,
            [jenis]
        );

        return q.rows;
    },

    // Mengambil satu data berdasarkan ID
    async getProductById(id) {
        const q = await db.query(
            `SELECT id, name, jenis, category, price, description
             FROM produk
             WHERE id = $1`,
            [id]
        );

        return q.rows[0] || null;
    },

    // Menambahkan data wisata atau kuliner
    async createProduct(d) {
        const q = await db.query(
            `INSERT INTO produk
             (name, jenis, category, price, description)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id, name, jenis, category, price, description`,
            [
                d.name,
                d.jenis || 'wisata',
                d.category,
                Number(d.price) || 0,
                d.description || null
            ]
        );

        return q.rows[0];
    },

    // Memperbarui data
    async updateProduct(id, d) {
        const q = await db.query(
            `UPDATE produk
             SET name = $1,
                 category = $2,
                 price = $3,
                 description = $4,
                 jenis = COALESCE($5, jenis)
             WHERE id = $6
             RETURNING id, name, jenis, category, price, description`,
            [
                d.name,
                d.category,
                Number(d.price) || 0,
                d.description || null,
                d.jenis || null,
                id
            ]
        );

        return q.rows[0] || null;
    },

    // Menghapus data
    async deleteProduct(id) {
        const q = await db.query(
            `DELETE FROM produk
             WHERE id = $1
             RETURNING id`,
            [id]
        );

        return q.rows[0] || null;
    }
};
