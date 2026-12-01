const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');
const store = require('../store');
const {
    normalizeMediaType,
    cleanString,
    publicUploadPath,
    deleteUploadFile
} = require('../utils/helpers');

router.get('/', async (req, res, next) => {
    try {
        res.json(await store.listMedia());
    } catch (err) {
        next(err);
    }
});

router.post('/', auth, upload.single('file'), async (req, res, next) => {
    try {
        const type = normalizeMediaType(req.body.type);
        const url = cleanString(req.body.url, 1000);

        if (req.file && type !== 'photo') {
            deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(400).json({ message: 'Hanya foto yang dapat diunggah langsung. Gunakan URL untuk video.' });
        }

        if (!req.file && !url) {
            return res.status(400).json({ message: 'Pilih file foto atau masukkan URL media.' });
        }

        const media = await store.createMedia({
            title: cleanString(req.body.title, 200),
            type,
            url: req.file ? publicUploadPath(req.file.filename) : url,
            category: cleanString(req.body.category, 100),
            description: cleanString(req.body.description, 1000)
        });

        return res.status(201).json(media);
    } catch (err) {
        if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
        return next(err);
    }
});

router.delete('/:id', auth, async (req, res, next) => {
    try {
        const removed = await store.deleteMedia(req.params.id);
        if (!removed) return res.status(404).json({ message: 'Media tidak ditemukan.' });

        if (removed.url) deleteUploadFile(removed.url);
        return res.json({ message: 'Media berhasil dihapus.' });
    } catch (err) {
        return next(err);
    }
});

module.exports = router;
