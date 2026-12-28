require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');

const logger = require('./middlewares/loggerMiddleware');
const requestMonitor = require('./middlewares/requestMonitor');
const webRoutes = require('./routes/web');

const app = express();
const PORT = process.env.PORT || 3000;

// Security
app.disable('x-powered-by');

// Body Parser
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: true, limit: '20kb' }));

// Session
app.use(session({
    name: 'tanyabali.sid',
    secret: process.env.SESSION_SECRET || 'development-only-change-this-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60 * 8
    }
}));

// Static Files - alamat lama
app.use(express.static(path.join(__dirname, 'css')));
app.use(express.static(path.join(__dirname, 'assets')));

// Static Files - alamat dengan prefix
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/js', express.static(path.join(__dirname, 'public', 'js')));

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Monitoring & Logger
app.use(requestMonitor);
app.use(logger);

// Global Variables
app.use((req, res, next) => {
    res.locals.currentUser = req.session ? req.session.user || null : null;
    res.locals.requestId = res.getHeader('X-Request-Id') || null;
    next();
});

// Web Routes
app.use('/', webRoutes);

// 404 Handler
app.use((req, res) => {
    const requestId = res.getHeader('X-Request-Id') || null;

    if (req.path.startsWith('/api/')) {
        return res.status(404).json({
            status: 'error',
            message: 'Endpoint tidak ditemukan.',
            requestId
        });
    }

    res.status(404).render('error', {
        title: 'Halaman tidak ditemukan',
        message: 'Halaman yang kamu cari tidak tersedia.',
        requestId
    });
});

// Error Handler
app.use((err, req, res, next) => {
    const requestId = res.getHeader('X-Request-Id') || null;
    console.error(JSON.stringify({ requestId, error: err.message, stack: err.stack }));

    if (req.path.startsWith('/api/')) {
        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server.',
            requestId
        });
    }

    res.status(500).render('error', {
        title: 'Terjadi kesalahan',
        message: 'Maaf, terjadi kendala. Silakan coba kembali.',
        requestId
    });
});

// Start Server hanya saat dijalankan langsung
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`TanyaBali berjalan di http://localhost:${PORT}`);
    });
}

module.exports = app;