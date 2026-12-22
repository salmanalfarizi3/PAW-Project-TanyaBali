
const TELEGRAM_API = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}`;

const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// Mengirim pesan ke Telegram Admin
exports.sendMessage = async (message) => {
    try {
        if (!process.env.TELEGRAM_BOT_TOKEN || !CHAT_ID) {
            throw new Error('Konfigurasi Telegram belum lengkap.');
        }

        const response = await fetch(`${TELEGRAM_API}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'HTML'
            })
        });

        const result = await response.json();

        if (!result.ok) {
            throw new Error(result.description || 'Gagal mengirim pesan Telegram.');
        }

        console.log('Notifikasi Telegram berhasil dikirim.');
        return result;
    } catch (error) {
        console.error('Telegram Error:', error.message);
        throw error;
    }
};
