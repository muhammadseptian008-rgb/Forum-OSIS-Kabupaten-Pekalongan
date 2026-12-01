const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const store = require('../store');
const { cleanString } = require('../utils/helpers');

const buildPatch = (body) => {
    const patch = {};

    for (const field of ['siteName', 'heroTitle', 'heroSubtitle', 'aboutText']) {
        if (body[field] !== undefined) patch[field] = cleanString(body[field], 5000);
    }

    if (body.contact && typeof body.contact === 'object') {
        patch.contact = {};
        for (const field of ['email', 'phone', 'address', 'instagram']) {
            if (body.contact[field] !== undefined) patch.contact[field] = cleanString(body.contact[field], 500);
        }
    }

    if (body.footer && typeof body.footer === 'object' && body.footer.description !== undefined) {
        patch.footer = { description: cleanString(body.footer.description, 2000) };
    }

    if (body.socialLinks && typeof body.socialLinks === 'object') {
        patch.socialLinks = {};
        for (const field of ['instagram', 'youtube', 'tiktok', 'email']) {
            if (body.socialLinks[field] !== undefined) patch.socialLinks[field] = cleanString(body.socialLinks[field], 500);
        }
    }

    return patch;
};

router.get('/', async (req, res, next) => {
    try {
        res.json(await store.getSettings());
    } catch (err) {
        next(err);
    }
});

router.put('/', auth, async (req, res, next) => {
    try {
        res.json(await store.updateSettings(buildPatch(req.body)));
    } catch (err) {
        next(err);
    }
});

module.exports = router;
