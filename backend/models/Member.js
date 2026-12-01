const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    position: { type: String, required: true },
    class: { type: String },
    photo: { type: String },
    bio: { type: String },
    socialLinks: {
        instagram: { type: String },
        facebook: { type: String },
        linkedin: { type: String }
    },
    order: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Member', memberSchema);
