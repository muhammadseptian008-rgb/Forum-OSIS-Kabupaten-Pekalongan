const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const bcrypt = require('bcryptjs');

const dataFile = path.join(os.tmpdir(), `osis-admin-test-${Date.now()}.json`);

process.env.USE_MEMORY_DB = 'true';
process.env.DATA_FILE = dataFile;
process.env.ADMIN_USERNAME = 'admin@test.local';
process.env.ADMIN_PASSWORD = 'password-awal';

const store = require('../store');

test.before(async () => {
    await store.init();
});

test.after(async () => {
    await store.close();
    fs.rmSync(dataFile, { force: true });
});

test('password admin mengikuti ADMIN_PASSWORD saat server restart', async () => {
    const first = await store.findUserByUsername('admin@test.local');
    assert.ok(first, 'admin dibuat saat init pertama');
    assert.strictEqual(await bcrypt.compare('password-awal', first.password), true);

    process.env.ADMIN_PASSWORD = 'password-baru-yang-kuat';
    await store.init();

    const second = await store.findUserByUsername('admin@test.local');
    assert.strictEqual(await bcrypt.compare('password-baru-yang-kuat', second.password), true);
    assert.strictEqual(await bcrypt.compare('password-awal', second.password), false);
});
