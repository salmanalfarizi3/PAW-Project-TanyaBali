const crypto = require('crypto');

/**
 * Middleware monitoring request: menambahkan X-Request-Id dan mencatat
 * durasi eksekusi, status HTTP, serta penggunaan memori RSS setelah respons selesai.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function requestMonitor(req, res, next) {
    const start = process.hrtime.bigint();
    const requestId = req.get('x-request-id') || crypto.randomUUID();
    res.setHeader('X-Request-Id', requestId);

    res.on('finish', () => {
        const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
        const rssMB = Number((process.memoryUsage().rss / 1024 / 1024).toFixed(1));
        console.log(
            JSON.stringify({
                requestId,
                method: req.method,
                path: req.originalUrl,
                status: res.statusCode,
                durationMs: Number(durationMs.toFixed(2)),
                rssMB
            })
        );
    });

    next();
}

module.exports = requestMonitor;