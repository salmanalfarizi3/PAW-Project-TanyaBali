
const bcrypt = require('bcryptjs');
const users = require('../models/userModel');
const telegramService = require('../services/telegramService');

// Halaman Login
exports.loginPage = (req, res) => {
    res.render('login', {
        title: 'Masuk — TanyaBali',
        error: null,
        email: '',
        next: req.query.next || '/'
    });
};

// Halaman Register
exports.registerPage = (req, res) => {
    res.render('register', {
        title: 'Daftar — TanyaBali',
        error: null,
        name: '',
        email: ''
    });
};

// Proses Register
exports.register = async (req, res, next) => {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (
        name.length < 2 ||
        name.length > 80 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        password.length < 8
    ) {
        return res.status(400).render('register', {
            title: 'Daftar — TanyaBali',
            error: 'Nama minimal 2 karakter, email harus valid, dan password minimal 8 karakter.',
            name,
            email
        });
    }

    try {
        if (await users.findByEmail(email)) {
            return res.status(409).render('register', {
                title: 'Daftar — TanyaBali',
                error: 'Email sudah terdaftar. Silakan masuk.',
                name,
                email
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        // Simpan pengguna baru ke database
        const user = await users.create({
            name,
            email,
            passwordHash
        });

        // Kirim notifikasi registrasi baru ke Telegram Admin
        try {
            await telegramService.sendMessage(
                '🎉 <b>Pengguna Baru Mendaftar!</b>\n\n' +
                `👤 Nama: ${name}\n` +
                `📧 Email: ${email}\n` +
                '✅ Status: Registrasi berhasil\n\n' +
                'TanyaBali Notification System'
            );
        } catch (telegramError) {
            console.error(
                'Notifikasi Telegram gagal:',
                telegramError.message
            );
        }

        // Buat session pengguna
        req.session.regenerate(err => {
            if (err) return next(err);

            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };

            res.redirect('/');
        });

    } catch (err) {
        if (err.code === '42P01') {
            return res.status(500).render('register', {
                title: 'Daftar — TanyaBali',
                error: 'Tabel users belum dibuat. Jalankan sql/schema.sql terlebih dahulu.',
                name,
                email
            });
        }

        next(err);
    }
};

// Proses Login
exports.login = async (req, res, next) => {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    try {
        const user = await users.findByEmail(email);

        const valid = user && await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!valid) {
            return res.status(401).render('login', {
                title: 'Masuk — TanyaBali',
                error: 'Email atau password tidak sesuai.',
                email,
                next: req.body.next || '/'
            });
        }

        req.session.regenerate(err => {
            if (err) return next(err);

            // Simpan identitas dan role ke session
            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };

            // Redirect berdasarkan role
            if (user.role === 'admin') {
                return res.redirect('/admin');
            }

            const dest = String(req.body.next || '/');

            return res.redirect(
                dest.startsWith('/') && !dest.startsWith('//')
                    ? dest
                    : '/'
            );
        });

    } catch (err) {
        next(err);
    }
};

// Proses Logout
exports.logout = (req, res, next) => {
    req.session.destroy(err => {
        if (err) return next(err);

        res.clearCookie('tanyabali.sid');
        res.redirect('/');
    });
};
