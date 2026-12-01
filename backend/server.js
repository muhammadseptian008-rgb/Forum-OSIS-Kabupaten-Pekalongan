const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const store = require('./store');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === 'production';
const distDir = path.resolve(__dirname, '..', 'frontend', 'dist');
const uploadsDir = path.resolve(__dirname, 'uploads');

if (process.env.TRUST_PROXY === 'true') {
    app.set('trust proxy', 1);
}

// ---------- Middleware keamanan & umum ----------
app.disable('x-powered-by');
app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            baseUri: ["'self'"],
            fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
            formAction: ["'self'"],
            frameAncestors: ["'self'"],
            imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
            objectSrc: ["'none'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
            connectSrc: ["'self'", 'https:', 'http:']
        }
    }
}));

const allowedOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

if (allowedOrigins.length > 0) {
    app.use(cors({ origin: allowedOrigins }));
} else if (!isProduction) {
    // Saat development frontend biasanya diakses lewat proxy Vite (same-origin).
    app.use(cors());
}

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// File upload disajikan dari path absolut agar tidak bergantung pada cwd.
app.use('/uploads', express.static(uploadsDir, {
    maxAge: '7d'
}));

// ---------- API ----------
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', database: store.getMode(), timestamp: new Date().toISOString() });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/news', require('./routes/news'));
app.use('/api/members', require('./routes/members'));
app.use('/api/programs', require('./routes/programs'));
app.use('/api/media', require('./routes/media'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/messages', require('./routes/messages'));

// Endpoint API yang tidak dikenal tetap mengembalikan JSON.
app.use('/api', (req, res) => {
    res.status(404).json({ message: 'Endpoint API tidak ditemukan.' });
});

// ---------- Frontend (hasil build Vite) ----------
if (fs.existsSync(path.join(distDir, 'index.html'))) {
    app.use(express.static(distDir, {
        index: false,
        maxAge: '1d',
        setHeaders: (res, filePath) => {
            if (filePath.endsWith('index.html')) {
                res.setHeader('Cache-Control', 'no-cache');
            }
        }
    }));

    // SPA fallback: semua route non-API diarahkan ke index.html.
    app.use((req, res, next) => {
        if (req.method !== 'GET') return next();
        if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
        res.setHeader('Cache-Control', 'no-cache');
        return res.sendFile(path.join(distDir, 'index.html'));
    });
} else {
    app.get('/', (req, res) => {
        res.json({
            message: 'API Forum OSIS Kabupaten Pekalongan berjalan.',
            note: 'Build frontend belum tersedia. Jalankan "npm run build" di folder frontend.'
        });
    });
}

// ---------- 404 & error handler ----------
app.use((req, res) => {
    res.status(404).json({ message: 'Halaman atau endpoint tidak ditemukan.' });
});

app.use((err, req, res, next) => {
    console.error('SERVER ERROR:', err);

    if (err && err.name === 'MulterError') {
        let message = 'Gagal mengunggah file.';
        if (err.code === 'LIMIT_FILE_SIZE') message = 'Ukuran file maksimal 30MB.';
        if (err.code === 'LIMIT_UNEXPECTED_FILE') message = 'Tipe file tidak didukung. Gunakan JPG, PNG, GIF, WEBP, MP4, WEBM, atau MP3.';
        return res.status(400).json({ message });
    }

    if (err && err.type === 'entity.too.large') {
        return res.status(413).json({ message: 'Ukuran data terlalu besar.' });
    }

    const status = err.status || 500;
    const message = status >= 500 && isProduction
        ? 'Terjadi kesalahan pada server.'
        : (err.message || 'Terjadi kesalahan pada server.');

    return res.status(status).json({ message });
});

let server;

async function start() {
    if (isProduction && !process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET wajib diatur saat NODE_ENV=production.');
    }

    if (isProduction && !process.env.MONGODB_URI && process.env.USE_MEMORY_DB !== 'true') {
        throw new Error('MONGODB_URI wajib diatur saat produksi (set USE_MEMORY_DB=true hanya untuk demo).');
    }

    if (!process.env.JWT_SECRET) {
        console.warn('PERINGATAN: JWT_SECRET belum diatur. Memakai secret development yang tidak aman.');
    }

    const mode = await store.init();
    if (mode === 'json') {
        console.warn('Mode penyimpanan: file lokal (backend/data/db.json).');
        if (isProduction) {
            console.warn('PERINGATAN: pada hosting dengan disk sementara, data bisa hilang saat redeploy. Gunakan MONGODB_URI.');
        }
    } else {
        console.log('Mode penyimpanan: MongoDB.');
    }

    server = app.listen(PORT, () => {
        console.log(`Server berjalan di port ${PORT}`);
    });

    const shutdown = (signal) => {
        console.log(`Menerima ${signal}, menutup server...`);
        server.close(async () => {
            try {
                await store.close();
            } finally {
                process.exit(0);
            }
        });
        setTimeout(() => process.exit(1), 10000).unref();
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

    return server;
}

if (require.main === module) {
    start().catch((err) => {
        console.error('Gagal menjalankan server:', err);
        process.exit(1);
    });
}

module.exports = { app, start };
