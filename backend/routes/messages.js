const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const auth = require('../middleware/auth');
const store = require('../store');
const { cleanString, isEmail } = require('../utils/helpers');

const messageLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Terlalu banyak pesan terkirim. Silakan coba lagi beberapa saat lagi.' }
});

router.post('/', messageLimiter, async (req, res, next) => {
    try {
        const name = cleanString(req.body.name, 150);
        const email = cleanString(req.body.email, 200);
        const subject = cleanString(req.body.subject, 200) || 'No Subject';
        const message = cleanString(req.body.message, 5000);

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Mohon isi semua field yang wajib (Nama, Email, Pesan).' });
        }

        if (!isEmail(email)) {
            return res.status(400).json({ message: 'Format email tidak valid.' });
        }

        const created = await store.createMessage({ name, email, subject, message });
        return res.status(201).json({ message: 'Pesan terkirim sukses!', data: created });
    } catch (err) {
        return next(err);
    }
});

router.get('/', auth, async (req, res, next) => {
    try {
        res.json(await store.listMessages());
    } catch (err) {
        next(err);
    }
});

router.delete('/:id', auth, async (req, res, next) => {
    try {
        const removed = await store.deleteMessage(req.params.id);
        if (!removed) return res.status(404).json({ message: 'Pesan tidak ditemukan.' });
        return res.json({ message: 'Pesan berhasil dihapus.' });
    } catch (err) {
        return next(err);
    }
});

router.patch('/:id/read', auth, async (req, res, next) => {
    try {
        const updated = await store.markMessageRead(req.params.id);
        if (!updated) return res.status(404).json({ message: 'Pesan tidak ditemukan.' });
        return res.json(updated);
    } catch (err) {
        return next(err);
    }
});

module.exports = router;
