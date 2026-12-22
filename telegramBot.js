
require('dotenv').config();

const db = require('./config/database');
const telegramService = require('./services/telegramService');

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ADMIN_CHAT_ID = String(process.env.TELEGRAM_CHAT_ID);

let offset = 0;

if (!TOKEN || !ADMIN_CHAT_ID) {
    console.error('Konfigurasi Telegram belum lengkap!');
    process.exit(1);
}

// Mengambil statistik TanyaBali dari database
async function getStatistics() {
    const users = await db.query(
        'SELECT COUNT(*) AS total FROM users'
    );

    const products = await db.query(
        `SELECT
            COUNT(*) AS total,
            COUNT(*) FILTER (WHERE jenis = 'wisata') AS wisata,
            COUNT(*) FILTER (WHERE jenis = 'kuliner') AS kuliner
         FROM produk`
    );

    const totalUsers = users.rows[0].total;
    const totalProducts = products.rows[0].total;
    const totalWisata = products.rows[0].wisata;
    const totalKuliner = products.rows[0].kuliner;

    return (
        '📊 <b>Statistik TanyaBali</b>\n\n' +
        `👥 Total Pengguna: ${totalUsers}\n` +
        `📦 Total Produk: ${totalProducts}\n` +
        `🏝️ Data Wisata: ${totalWisata}\n` +
        `🍜 Data Kuliner: ${totalKuliner}\n\n` +
        'TanyaBali Admin Bot'
    );
}

// Memproses perintah Telegram
async function handleCommand(message) {
    if (!message || !message.text) return;

    const chatId = String(message.chat.id);

    // Hanya admin yang boleh menggunakan bot
    if (chatId !== ADMIN_CHAT_ID) {
        console.log('Akses bot ditolak:', chatId);
        return;
    }

    const command = message.text
        .trim()
        .split(/\s+/)[0]
        .split('@')[0]
        .toLowerCase();

    if (command === '/start') {
        await telegramService.sendMessage(
            '👋 <b>Selamat datang di TanyaBali Admin Bot!</b>\n\n' +
            'Bot berhasil terhubung dengan aplikasi TanyaBali.\n\n' +
            'Perintah yang tersedia:\n' +
            '/start - Memulai bot\n' +
            '/stats - Melihat statistik aplikasi'
        );
    }

    else if (command === '/stats') {
        const statistics = await getStatistics();
        await telegramService.sendMessage(statistics);
    }
}

// Menjalankan Long Polling
async function startPolling() {
    console.log('Telegram Long Polling aktif...');

    while (true) {
        try {
            const response = await fetch(
                `https://api.telegram.org/bot${TOKEN}/getUpdates?offset=${offset}&timeout=30&allowed_updates=%5B%22message%22%5D`
            );

            const result = await response.json();

            if (!result.ok) {
                throw new Error(result.description);
            }

            for (const update of result.result) {
                offset = update.update_id + 1;

                try {
                    await handleCommand(update.message);
                } catch (error) {
                    console.error('Gagal memproses command:', error.message);
                }
            }
        } catch (error) {
            console.error('Polling error:', error.message);

            await new Promise(resolve => setTimeout(resolve, 3000));
        }
    }
}

startPolling();
