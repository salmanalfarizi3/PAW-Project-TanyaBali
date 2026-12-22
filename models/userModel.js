
const db = require('../config/database');

// Mencari pengguna berdasarkan email
exports.findByEmail = async (email) => {
    const q = await db.query(
        `SELECT id, name, email, password_hash, role
         FROM users
         WHERE LOWER(email) = LOWER($1)
         LIMIT 1`,
        [email]
    );

    return q.rows[0] || null;
};

// Membuat akun pengguna baru
exports.create = async ({ name, email, passwordHash }) => {
    const q = await db.query(
        `INSERT INTO users (name, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, role`,
        [name, email, passwordHash]
    );

    return q.rows[0];
};

// Mengambil seluruh data pengguna untuk Admin
exports.getAllUsers = async () => {
    const q = await db.query(
        `SELECT id, name, email, role, created_at
         FROM users
         ORDER BY id DESC`
    );

    return q.rows;
};
