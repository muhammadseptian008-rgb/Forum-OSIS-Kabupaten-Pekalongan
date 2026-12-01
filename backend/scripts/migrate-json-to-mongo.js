// Migrasi data dari penyimpanan file JSON (backend/data/db.json) ke MongoDB.
//
// Pemakaian:
//   npm run migrate            -> migrasi sungguhan
//   npm run migrate -- --dry-run -> hanya menampilkan rencana, tanpa menulis
//
// Aman dijalankan berulang: data yang sudah ada (berdasarkan slug/url/nama)
// akan dilewati, bukan diduplikasi. Akun user TIDAK dimigrasikan karena admin
// sudah dibuat otomatis oleh server.
require('dotenv').config();

const fs = require('fs/promises');
const path = require('path');
const mongoose = require('mongoose');

const News = require('../models/News');
const Member = require('../models/Member');
const Program = require('../models/Program');
const Media = require('../models/Media');
const Message = require('../models/Message');
const Settings = require('../models/Settings');

const DRY_RUN = process.argv.includes('--dry-run');
const DATA_FILE = process.env.DATA_FILE
    ? path.resolve(process.env.DATA_FILE)
    : path.join(__dirname, '..', 'data', 'db.json');

const toDate = (value, fallback = new Date()) => {
    if (!value) return fallback;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? fallback : date;
};

const isFilled = (value) => {
    if (typeof value === 'string') return value.trim() !== '';
    if (Array.isArray(value)) return value.length > 0;
    return value !== undefined && value !== null;
};

const pickFilled = (source, keys) => {
    const result = {};
    for (const key of keys) {
        if (isFilled(source[key])) result[key] = source[key];
    }
    return result;
};

const slugify = (value) => String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const summary = { created: 0, skipped: 0, failed: 0 };
const failures = [];

async function connect() {
    const uri = (process.env.MONGODB_URI || '').trim();
    if (!uri) {
        throw new Error('MONGODB_URI belum diisi di backend/.env.');
    }
    if ((process.env.USE_MEMORY_DB || '').toLowerCase() === 'true') {
        throw new Error('USE_MEMORY_DB masih true. Set false agar migrasi menulis ke MongoDB.');
    }
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
    console.log('Terhubung ke MongoDB. Database:', mongoose.connection.db.databaseName);
}

function report(label, total) {
    console.log(`${label}: ${total} data, dibuat ${summary.created}, dilewati ${summary.skipped}, gagal ${summary.failed}`);
    summary.created = 0;
    summary.skipped = 0;
    summary.failed = 0;
}

async function migrateNews(items = []) {
    for (const item of items) {
        try {
            const slug = (item.slug || slugify(item.title) || `berita-${Date.now()}`).trim();
            if (await News.exists({ slug })) {
                summary.skipped += 1;
                continue;
            }
            if (DRY_RUN) {
                summary.created += 1;
                continue;
            }
            await News.create({
                ...pickFilled(item, ['title', 'content', 'excerpt', 'image', 'category', 'views']),
                slug,
                title: item.title || 'Tanpa Judul',
                content: item.content || '',
                category: item.category || 'berita',
                publishedAt: toDate(item.publishedAt || item.createdAt),
                createdAt: toDate(item.createdAt),
                updatedAt: toDate(item.updatedAt || item.createdAt)
            });
            summary.created += 1;
        } catch (err) {
            summary.failed += 1;
            failures.push(`news "${item.title}": ${err.message}`);
        }
    }
    report('Berita', items.length);
}

async function migrateMembers(items = []) {
    for (const item of items) {
        try {
            if (!item.name || !item.position) {
                summary.skipped += 1;
                continue;
            }
            if (await Member.exists({ name: item.name, position: item.position })) {
                summary.skipped += 1;
                continue;
            }
            if (DRY_RUN) {
                summary.created += 1;
                continue;
            }
            await Member.create({
                ...pickFilled(item, ['name', 'position', 'class', 'bio', 'order']),
                photo: item.photo || item.image || '',
                createdAt: toDate(item.createdAt),
                updatedAt: toDate(item.updatedAt || item.createdAt)
            });
            summary.created += 1;
        } catch (err) {
            summary.failed += 1;
            failures.push(`member "${item.name}": ${err.message}`);
        }
    }
    report('Anggota', items.length);
}

async function migratePrograms(items = []) {
    for (const item of items) {
        try {
            const slug = (item.slug || slugify(item.title) || `program-${Date.now()}`).trim();
            if (await Program.exists({ slug })) {
                summary.skipped += 1;
                continue;
            }
            if (DRY_RUN) {
                summary.created += 1;
                continue;
            }
            const status = ['planned', 'ongoing', 'completed'].includes(item.status) ? item.status : 'planned';
            const progress = Math.min(Math.max(Number(item.progress) || 0, 0), 100);
            await Program.create({
                ...pickFilled(item, ['title', 'description', 'shortDesc', 'location', 'date', 'image']),
                slug,
                title: item.title || 'Tanpa Judul',
                status,
                progress,
                createdAt: toDate(item.createdAt),
                updatedAt: toDate(item.updatedAt || item.createdAt)
            });
            summary.created += 1;
        } catch (err) {
            summary.failed += 1;
            failures.push(`program "${item.title}": ${err.message}`);
        }
    }
    report('Program', items.length);
}

async function migrateMedia(items = []) {
    for (const item of items) {
        try {
            if (!item.url) {
                summary.skipped += 1;
                continue;
            }
            if (await Media.exists({ url: item.url })) {
                summary.skipped += 1;
                continue;
            }
            if (DRY_RUN) {
                summary.created += 1;
                continue;
            }
            const type = item.type === 'video' ? 'video' : 'photo';
            await Media.create({
                ...pickFilled(item, ['title', 'category', 'description', 'thumbnail']),
                type,
                url: item.url,
                uploadedAt: toDate(item.uploadedAt || item.createdAt),
                createdAt: toDate(item.createdAt)
            });
            summary.created += 1;
        } catch (err) {
            summary.failed += 1;
            failures.push(`media "${item.title || item.url}": ${err.message}`);
        }
    }
    report('Media', items.length);
}

async function migrateMessages(items = []) {
    for (const item of items) {
        try {
            if (!item.name || !item.email || !item.message) {
                summary.skipped += 1;
                continue;
            }
            const createdAt = toDate(item.createdAt);
            if (await Message.exists({
                name: item.name,
                email: item.email,
                message: item.message,
                createdAt
            })) {
                summary.skipped += 1;
                continue;
            }
            if (DRY_RUN) {
                summary.created += 1;
                continue;
            }
            await Message.create({
                name: item.name,
                email: item.email,
                subject: item.subject || 'No Subject',
                message: item.message,
                status: item.status === 'read' ? 'read' : 'unread',
                createdAt
            });
            summary.created += 1;
        } catch (err) {
            summary.failed += 1;
            failures.push(`message "${item.subject || item.name}": ${err.message}`);
        }
    }
    report('Pesan', items.length);
}

async function migrateSettings(source = {}) {
    const current = await Settings.findOne();
    const contact = {
        ...((current && current.contact) ? JSON.parse(JSON.stringify(current.contact)) : {}),
        ...pickFilled(source.contact || {}, ['address', 'phone', 'email', 'instagram'])
    };
    const footer = {
        ...((current && current.footer) ? JSON.parse(JSON.stringify(current.footer)) : {}),
        ...pickFilled(source.footer || {}, ['description'])
    };

    if (DRY_RUN) {
        console.log('Pengaturan: akan diperbarui dengan nilai yang terisi dari db.json.');
        return;
    }

    const patch = {
        ...pickFilled(source, ['siteName', 'heroTitle', 'heroSubtitle', 'aboutText']),
        contact,
        footer,
        ...(current ? {} : { createdAt: new Date() }),
        updatedAt: new Date()
    };

    if (current) {
        await Settings.updateOne({ _id: current._id }, { $set: patch });
    } else {
        await Settings.create(patch);
    }
    console.log('Pengaturan: diperbarui dari db.json (field yang kosong tidak menimpa nilai lama).');
}

(async () => {
    let data;
    try {
        data = JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
    } catch (err) {
        if (err.code === 'ENOENT') {
            console.log(`File ${DATA_FILE} tidak ditemukan. Tidak ada yang dimigrasikan.`);
            return;
        }
        throw new Error(`Gagal membaca ${DATA_FILE}: ${err.message}`);
    }

    console.log(`Sumber : ${DATA_FILE}`);
    console.log(`Mode   : ${DRY_RUN ? 'DRY RUN (tidak menulis apa pun)' : 'MIGRASI'}`);

    await connect();

    await migrateNews(data.news);
    await migrateMembers(data.members);
    await migratePrograms(data.programs);
    await migrateMedia(data.media);
    await migrateMessages(data.messages);
    await migrateSettings(data.settings || {});

    if (failures.length) {
        console.log('\nDetail kegagalan:');
        for (const failure of failures) console.log(`- ${failure}`);
    }

    console.log(`\n${DRY_RUN ? 'Simulasi selesai.' : 'Migrasi selesai.'} Data lama di db.json tidak diubah.`);
    await mongoose.disconnect();
})().catch(async (err) => {
    console.error('Migrasi gagal:', err.message);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
});
