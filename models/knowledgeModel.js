
const db = require('../config/database');

const STOP_WORDS = [
    'yang', 'dan', 'atau', 'apa', 'dimana',
    'untuk', 'dari', 'dengan', 'saya', 'kamu',
    'tolong', 'ingin', 'bisa', 'berapa', 'bagaimana',
    'apakah', 'ada', 'di', 'ke', 'ini', 'itu'
];

function extractTerms(question) {
    return [
        ...new Set(
            String(question || '')
                .toLowerCase()
                .match(/[a-z0-9]{3,}/g) || []
        )
    ].filter(term => !STOP_WORDS.includes(term));
}

// ===================================
// CRUD PENGETAHUAN CHATBOT
// ===================================

exports.getAll = async () => {
    const q = await db.query(
        `SELECT id, name, category, description, keywords,
                is_active, created_at, updated_at
         FROM chatbot_knowledge
         ORDER BY id DESC`
    );

    return q.rows;
};

exports.getById = async (id) => {
    const q = await db.query(
        `SELECT id, name, category, description, keywords,
                is_active, created_at, updated_at
         FROM chatbot_knowledge
         WHERE id = $1`,
        [id]
    );

    return q.rows[0] || null;
};

exports.create = async (data) => {
    const q = await db.query(
        `INSERT INTO chatbot_knowledge
            (name, category, description, keywords, is_active)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [
            data.name,
            data.category,
            data.description,
            data.keywords || null,
            data.is_active !== false
        ]
    );

    return q.rows[0];
};

exports.update = async (id, data) => {
    const q = await db.query(
        `UPDATE chatbot_knowledge
         SET name = $1,
             category = $2,
             description = $3,
             keywords = $4,
             is_active = $5,
             updated_at = NOW()
         WHERE id = $6
         RETURNING *`,
        [
            data.name,
            data.category,
            data.description,
            data.keywords || null,
            data.is_active !== false,
            id
        ]
    );

    return q.rows[0] || null;
};

exports.delete = async (id) => {
    const q = await db.query(
        `DELETE FROM chatbot_knowledge
         WHERE id = $1
         RETURNING id`,
        [id]
    );

    return q.rows[0] || null;
};

// ===================================
// PENCARIAN GABUNGAN UNTUK CHATBOT
// ===================================

exports.search = async (question) => {
    const terms = extractTerms(question);

    if (!terms.length) return [];

    const clauses = terms.map((_, index) => {
        const param = `$${index + 1}`;

        return `(
            LOWER(name) LIKE ${param}
            OR LOWER(category) LIKE ${param}
            OR LOWER(COALESCE(description, '')) LIKE ${param}
            OR LOWER(COALESCE(keywords, '')) LIKE ${param}
        )`;
    });

    const values = terms.map(term => `%${term}%`);

    const knowledgeQuery = `
        SELECT
            id,
            name,
            category,
            0::numeric AS price,
            description,
            'knowledge' AS source
        FROM chatbot_knowledge
        WHERE is_active = TRUE
          AND (${clauses.join(' OR ')})
    `;

    const productQuery = `
        SELECT
            id,
            name,
            COALESCE(category, jenis, 'Informasi Wisata') AS category,
            COALESCE(price, 0)::numeric AS price,
            description,
            'produk' AS source
        FROM produk
        WHERE (${clauses.join(' OR ')})
    `;

    const sql = `
        SELECT * FROM (
            ${knowledgeQuery}
            UNION ALL
            ${productQuery}
        ) AS combined_results
        LIMIT 10
    `;

    const q = await db.query(sql, [...values, ...values]);

    return q.rows;
};
