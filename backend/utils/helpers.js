const crypto = require('crypto');
const path = require('path');
const fs = require('fs');

const UPLOAD_DIR = path.resolve(__dirname, '..', 'uploads');

function slugify(text) {
    return String(text || '')
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 90) || 'item-' + Date.now().toString(36);
}

async function uniqueSlug(base, exists) {
    const root = slugify(base);
    let candidate = root;
    let counter = 1;
    // Batasi percobaan agar tidak pernah menggantung.
    while (counter <= 50) {
        if (!(await exists(candidate))) return candidate;
        candidate = `${root}-${++counter}`;
    }
    return `${root}-${crypto.randomBytes(3).toString('hex')}`;
}

function makeExcerpt(content, maxLength = 160) {
    const text = String(content || '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).replace(/\s+\S*$/, '') + '...';
}

function normalizeCategory(value) {
    const allowed = ['berita', 'pengumuman', 'kegiatan', 'prestasi'];
    const category = String(value || '').toLowerCase().trim();
    return allowed.includes(category) ? category : 'berita';
}

function normalizeStatus(value) {
    const status = String(value || '').toLowerCase().trim();
    if (['ongoing', 'on-going', 'berjalan'].includes(status)) return 'ongoing';
    if (['completed', 'selesai'].includes(status)) return 'completed';
    return 'planned';
}

function normalizeMediaType(value) {
    const type = String(value || '').toLowerCase().trim();
    return type === 'video' ? 'video' : 'photo';
}

function toInt(value, fallback = 0) {
    const number = Number.parseInt(value, 10);
    return Number.isFinite(number) ? number : fallback;
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

function cleanString(value, maxLength = 5000) {
    if (value === undefined || value === null) return '';
    return String(value).trim().slice(0, maxLength);
}

function publicUploadPath(filename) {
    return `/uploads/${filename}`;
}

function deleteUploadFile(url) {
    if (!url || typeof url !== 'string' || !url.startsWith('/uploads/')) return;
    const filename = path.basename(url);
    if (!filename) return;
    fs.promises.unlink(path.join(UPLOAD_DIR, filename)).catch(() => {});
}

module.exports = {
    UPLOAD_DIR,
    slugify,
    uniqueSlug,
    makeExcerpt,
    normalizeCategory,
    normalizeStatus,
    normalizeMediaType,
    toInt,
    clamp,
    isEmail,
    cleanString,
    publicUploadPath,
    deleteUploadFile
};
