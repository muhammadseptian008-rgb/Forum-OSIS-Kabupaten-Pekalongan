const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
    siteName: { type: String, default: "Forum OSIS Kabupaten Pekalongan" },
    heroTitle: { type: String, default: "Wadah Aspirasi & Sinergi OSIS Se-Kabupaten" },
    heroSubtitle: { type: String, default: "Membangun kolaborasi strategis antar pengurus OSIS se-Kabupaten Pekalongan." },
    aboutText: { type: String, default: "Forum OSIS Kabupaten Pekalongan (FOSIS) adalah wadah pemersatu dan silaturahmi antar pengurus OSIS." },
    socialLinks: {
        instagram: { type: String },
        youtube: { type: String },
        tiktok: { type: String },
        email: { type: String }
    },
    contact: {
        address: { type: String },
        phone: { type: String },
        email: { type: String },
        instagram: { type: String }
    },
    footer: {
        description: { type: String },
        quickLinks: [{
            label: { type: String },
            url: { type: String }
        }]
    },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Settings', settingsSchema);
