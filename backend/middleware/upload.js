const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { UPLOAD_DIR } = require('../utils/helpers');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${extension}`;
        cb(null, uniqueName);
    }
});

const allowedExtensions = /\.(jpe?g|png|gif|webp|mp4|webm|mp3)$/i;
const allowedMimeTypes = /^(image\/(jpeg|png|gif|webp)|video\/(mp4|webm)|audio\/(mpeg|mp3))$/i;

const fileFilter = (req, file, cb) => {
    const hasValidExtension = allowedExtensions.test(path.extname(file.originalname));
    const hasValidMimeType = allowedMimeTypes.test(file.mimetype);

    if (hasValidExtension && hasValidMimeType) {
        return cb(null, true);
    }

    cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', 'file'));
};

const upload = multer({
    storage,
    limits: {
        fileSize: 30 * 1024 * 1024 // 30 MB
    },
    fileFilter
});

module.exports = upload;
