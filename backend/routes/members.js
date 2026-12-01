const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');
const store = require('../store');
const {
    cleanString,
    toInt,
    publicUploadPath,
    deleteUploadFile
} = require('../utils/helpers');

router.get('/', async (req, res, next) => {
    try {
        res.json(await store.listMembers());
    } catch (err) {
        next(err);
    }
});

router.post('/', auth, upload.single('image'), async (req, res, next) => {
    try {
        const name = cleanString(req.body.name, 150);
        const position = cleanString(req.body.position, 150);

        if (!name || !position) {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(400).json({ message: 'Nama dan jabatan wajib diisi.' });
        }

        const member = await store.createMember({
            name,
            position,
            class: cleanString(req.body.class, 100),
            bio: cleanString(req.body.bio, 2000),
            photo: req.file ? publicUploadPath(req.file.filename) : cleanString(req.body.photo || req.body.image, 1000),
            order: toInt(req.body.order, 0)
        });

        return res.status(201).json(member);
    } catch (err) {
        if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
        return next(err);
    }
});

router.put('/:id', auth, upload.single('image'), async (req, res, next) => {
    try {
        const existing = await store.findMemberById(req.params.id);
        if (!existing) {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(404).json({ message: 'Anggota tidak ditemukan.' });
        }

        const patch = {};
        if (req.body.name !== undefined) patch.name = cleanString(req.body.name, 150);
        if (req.body.position !== undefined) patch.position = cleanString(req.body.position, 150);
        if (req.body.class !== undefined) patch.class = cleanString(req.body.class, 100);
        if (req.body.bio !== undefined) patch.bio = cleanString(req.body.bio, 2000);
        if (req.body.order !== undefined) patch.order = toInt(req.body.order, existing.order || 0);

        if (patch.name === '' || patch.position === '') {
            if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
            return res.status(400).json({ message: 'Nama dan jabatan tidak boleh kosong.' });
        }

        if (req.file) {
            patch.photo = publicUploadPath(req.file.filename);
        } else if (req.body.photo !== undefined || req.body.image !== undefined) {
            patch.photo = cleanString(req.body.photo || req.body.image, 1000);
        }

        const updated = await store.updateMember(existing._id, patch);

        if (req.file && existing.photo) {
            deleteUploadFile(existing.photo);
        }

        return res.json(updated);
    } catch (err) {
        if (req.file) deleteUploadFile(publicUploadPath(req.file.filename));
        return next(err);
    }
});

router.delete('/:id', auth, async (req, res, next) => {
    try {
        const removed = await store.deleteMember(req.params.id);
        if (!removed) return res.status(404).json({ message: 'Anggota tidak ditemukan.' });

        if (removed.photo) deleteUploadFile(removed.photo);
        return res.json({ message: 'Anggota berhasil dihapus.' });
    } catch (err) {
        return next(err);
    }
});

module.exports = router;
