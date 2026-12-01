const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');
const store = require('../store');
const {
    uniqueSlug,
    makeExcerpt,
    normalizeCategory,
    cleanString,
    publicUploadPath,
    deleteUploadFile
} = require('../utils/helpers');

router.get('/', async (req, res, next) => {
    try {
        res.json(await store.listNews());
    } catch (err) {
        next(err);
    }
});

router.get('/slug/:slug', async (req, res, next) => {
    try {
        const item = await store.findNewsBySlug(req.params.slug);
        if (!item) return res.status(404).json({ message: 'Berita tidak ditemukan.' });
        return res.json(item);
    } catch (err) {
        return next(err);
    }
});

router.post('/', auth, upload.single('image'), async (req, res, next) => {
    try {
        const title = cleanString(req.body.title, 200);
        const content = cleanString(req.body.content, 50000);

        if (!title || !content) {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(400).json({ message: 'Judul dan isi berita wajib diisi.' });
        }

        const slug = await uniqueSlug(title, (candidate) => store.newsSlugExists(candidate));
        const item = await store.createNews({
            title,
            slug,
            content,
            excerpt: cleanString(req.body.excerpt, 300) || makeExcerpt(content),
            image: req.file ? publicUploadPath(req.file.filename) : cleanString(req.body.image, 1000),
            category: normalizeCategory(req.body.category)
        });

        return res.status(201).json(item);
    } catch (err) {
        if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
        return next(err);
    }
});

router.put('/:id', auth, upload.single('image'), async (req, res, next) => {
    try {
        const existing = await store.findNewsById(req.params.id);
        if (!existing) {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(404).json({ message: 'Berita tidak ditemukan.' });
        }

        const title = req.body.title !== undefined ? cleanString(req.body.title, 200) : existing.title;
        const content = req.body.content !== undefined ? cleanString(req.body.content, 50000) : existing.content;

        if (!title || !content) {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(400).json({ message: 'Judul dan isi berita wajib diisi.' });
        }

        let slug = existing.slug;
        if (title !== existing.title || !slug) {
            slug = await uniqueSlug(title, (candidate) => store.newsSlugExists(candidate, existing._id));
        }

        const patch = {
            title,
            slug,
            content,
            excerpt: req.body.excerpt !== undefined
                ? (cleanString(req.body.excerpt, 300) || makeExcerpt(content))
                : (existing.excerpt || makeExcerpt(content)),
            category: req.body.category !== undefined ? normalizeCategory(req.body.category) : existing.category
        };

        if (req.file) {
            patch.image = publicUploadPath(req.file.filename);
        } else if (req.body.image !== undefined) {
            patch.image = cleanString(req.body.image, 1000);
        }

        const updated = await store.updateNews(existing._id, patch);

        if (req.file && existing.image) {
            deleteUploadFile(existing.image);
        }

        return res.json(updated);
    } catch (err) {
        if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
        return next(err);
    }
});

router.delete('/:id', auth, async (req, res, next) => {
    try {
        const removed = await store.deleteNews(req.params.id);
        if (!removed) return res.status(404).json({ message: 'Berita tidak ditemukan.' });

        if (removed.image) deleteUploadFile(removed.image);
        return res.json({ message: 'Berita berhasil dihapus.' });
    } catch (err) {
        return next(err);
    }
});

module.exports = router;
