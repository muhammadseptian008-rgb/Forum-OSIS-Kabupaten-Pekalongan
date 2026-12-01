const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');
const store = require('../store');
const {
    uniqueSlug,
    normalizeStatus,
    cleanString,
    toInt,
    clamp,
    publicUploadPath,
    deleteUploadFile
} = require('../utils/helpers');

const buildPatch = (body) => {
    const patch = {};
    if (body.title !== undefined) patch.title = cleanString(body.title, 200);
    if (body.description !== undefined) patch.description = cleanString(body.description, 20000);
    if (body.shortDesc !== undefined) patch.shortDesc = cleanString(body.shortDesc, 500);
    if (body.location !== undefined) patch.location = cleanString(body.location, 200);
    if (body.date !== undefined) patch.date = cleanString(body.date, 100);
    if (body.status !== undefined) patch.status = normalizeStatus(body.status);
    if (body.progress !== undefined) patch.progress = clamp(toInt(body.progress, 0), 0, 100);
    return patch;
};

router.get('/', async (req, res, next) => {
    try {
        res.json(await store.listPrograms());
    } catch (err) {
        next(err);
    }
});

router.get('/slug/:slug', async (req, res, next) => {
    try {
        const item = await store.findProgramBySlug(req.params.slug);
        if (!item) return res.status(404).json({ message: 'Program tidak ditemukan.' });
        return res.json(item);
    } catch (err) {
        return next(err);
    }
});

router.post('/', auth, upload.single('image'), async (req, res, next) => {
    try {
        const title = cleanString(req.body.title, 200);
        if (!title) {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(400).json({ message: 'Judul program wajib diisi.' });
        }

        const slug = await uniqueSlug(req.body.slug || title, (candidate) => store.programSlugExists(candidate));
        const program = await store.createProgram({
            ...buildPatch(req.body),
            title,
            slug,
            image: req.file ? publicUploadPath(req.file.filename) : cleanString(req.body.image, 1000)
        });

        return res.status(201).json(program);
    } catch (err) {
        if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
        return next(err);
    }
});

router.put('/:id', auth, upload.single('image'), async (req, res, next) => {
    try {
        const existing = await store.findProgramById(req.params.id);
        if (!existing) {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(404).json({ message: 'Program tidak ditemukan.' });
        }

        const patch = buildPatch(req.body);
        if (patch.title === '') {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(400).json({ message: 'Judul program tidak boleh kosong.' });
        }

        if ((patch.title && patch.title !== existing.title) || req.body.slug) {
            patch.slug = await uniqueSlug(req.body.slug || patch.title || existing.title,
                (candidate) => store.programSlugExists(candidate, existing._id));
        }

        if (req.file) {
            patch.image = publicUploadPath(req.file.filename);
        } else if (req.body.image !== undefined) {
            patch.image = cleanString(req.body.image, 1000);
        }

        const updated = await store.updateProgram(existing._id, patch);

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
        const removed = await store.deleteProgram(req.params.id);
        if (!removed) return res.status(404).json({ message: 'Program tidak ditemukan.' });

        if (removed.image) deleteUploadFile(removed.image);
        return res.json({ message: 'Program berhasil dihapus.' });
    } catch (err) {
        return next(err);
    }
});

module.exports = router;
