const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const dataFile = path.join(os.tmpdir(), `osis-test-${Date.now()}.json`);

process.env.USE_MEMORY_DB = 'true';
process.env.DATA_FILE = dataFile;
process.env.ADMIN_USERNAME = 'admin@test.local';
process.env.ADMIN_PASSWORD = 'test-password';

const store = require('../store');

test.before(async () => {
    await store.init();
});

test.after(async () => {
    await store.close();
    fs.rmSync(dataFile, { force: true });
});

test('membuat, membaca, dan menghapus media', async () => {
    const created = await store.createMedia({
        title: 'Test Media',
        type: 'photo',
        url: '/uploads/test.png'
    });

    assert.ok(created._id);
    assert.strictEqual(created.type, 'photo');

    const list = await store.listMedia();
    assert.strictEqual(list.length, 1);

    const removed = await store.deleteMedia(created._id);
    assert.strictEqual(removed._id, created._id);
    assert.strictEqual((await store.listMedia()).length, 0);
});

test('berita memiliki slug unik dan pengaturan dapat diubah', async () => {
    const first = await store.createNews({
        title: 'Berita Uji',
        slug: 'berita-uji',
        content: 'Isi berita uji',
        excerpt: 'Ringkasan'
    });

    assert.strictEqual(first.slug, 'berita-uji');
    assert.strictEqual(await store.newsSlugExists('berita-uji'), true);
    assert.strictEqual(await store.newsSlugExists('berita-uji', first._id), false);

    const updated = await store.updateSettings({
        contact: { email: 'baru@example.com' }
    });

    assert.strictEqual(updated.contact.email, 'baru@example.com');
    assert.ok(updated.contact.phone, 'field kontak lain tetap dipertahankan');
});
