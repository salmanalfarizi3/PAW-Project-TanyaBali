
exports.requireAuth = (req, res, next) => {
    if (!req.session.user) {
        if (req.path.startsWith('/api/')) {
            return res.status(401).json({
                status: 'error',
                message: 'Silakan login terlebih dahulu.'
            });
        }

        return res.redirect(
            '/login?next=' + encodeURIComponent(req.originalUrl)
        );
    }

    next();
};

// Middleware khusus Admin
exports.requireAdmin = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }

    if (req.session.user.role !== 'admin') {
        return res.status(403).render('403', {
            title: 'Akses Ditolak — TanyaBali'
        });
    }

    next();
};

// Redirect jika sudah login
exports.redirectIfAuth = (req, res, next) => {
    if (req.session.user) {
        return res.redirect('/');
    }

    next();
};
