const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
    title: { type: String },
    type: { type: String, enum: ["photo", "video"], default: "photo", required: true },
    url: { type: String, required: true },
    thumbnail: { type: String },
    category: { type: String },
    description: { type: String },
    uploadedAt: { type: Date, default: Date.now },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Media', mediaSchema);
