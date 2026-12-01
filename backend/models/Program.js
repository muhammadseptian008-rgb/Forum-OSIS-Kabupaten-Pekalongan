const mongoose = require('mongoose');

const programSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    shortDesc: { type: String },
    location: { type: String },
    date: { type: String },
    status: { type: String, enum: ["planned", "ongoing", "completed"], default: "planned" },
    progress: { type: Number, default: 0 },
    image: { type: String },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Program', programSchema);
