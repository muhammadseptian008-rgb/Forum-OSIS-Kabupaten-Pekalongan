// Seed dijalankan otomatis saat server start:
// - akun admin dibuat jika belum ada (ADMIN_USERNAME / ADMIN_PASSWORD)
// - dokumen pengaturan awal dibuat jika belum ada
//
// Skrip ini hanya memastikan inisialisasi basis data berjalan tanpa membuka port HTTP.
require('dotenv').config();
const store = require('./store');

(async () => {
    try {
        const mode = await store.init();
        const settings = await store.getSettings();
        console.log(`Seed selesai. Mode basis data: ${mode}. Situs: ${settings.siteName}`);
        await store.close();
        process.exit(0);
    } catch (err) {
        console.error('Seed gagal:', err);
        process.exit(1);
    }
})();
