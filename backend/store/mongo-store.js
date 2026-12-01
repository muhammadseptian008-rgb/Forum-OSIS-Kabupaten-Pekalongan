const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { defaultSettings, clone } = require('./defaults');

const plain = (doc) => (doc ? JSON.parse(JSON.stringify(doc)) : null);
const isValidId = (id) => mongoose.isValidObjectId(id);

async function create(uri) {
    await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 8000,
        maxPoolSize: 10
    });

    const User = require('../models/User');
    const News = require('../models/News');
    const Member = require('../models/Member');
    const Program = require('../models/Program');
    const Media = require('../models/Media');
    const Message = require('../models/Message');
    const Settings = require('../models/Settings');

    // Pastikan akun admin tersedia.
    const adminUsername = (process.env.ADMIN_USERNAME || 'admin').trim();
    const adminExists = await User.findOne({ username: adminUsername });
    if (!adminExists) {
        const adminPassword = process.env.ADMIN_PASSWORD || require('crypto').randomBytes(12).toString('base64url');
        await User.create({
            username: adminUsername,
            password: adminPassword,
            role: 'admin'
        });
        if (!process.env.ADMIN_PASSWORD) {
            console.warn('ADMIN_PASSWORD belum diatur. Password admin sementara:', adminPassword);
        }
        console.log(`Akun admin awal dibuat untuk ${adminUsername}`);
    } else if (process.env.ADMIN_PASSWORD) {
        // Sinkronkan password admin dengan env agar perubahan ADMIN_PASSWORD
        // saat deploy benar-benar berlaku (tanpa perlu menghapus user).
        const passwordMatches = await bcrypt.compare(process.env.ADMIN_PASSWORD, adminExists.password);
        if (!passwordMatches) {
            adminExists.password = process.env.ADMIN_PASSWORD;
            adminExists.role = 'admin';
            await adminExists.save();
            console.log('Password admin disinkronkan dari ADMIN_PASSWORD.');
        }
    }

    // Pastikan dokumen pengaturan tersedia.
    let settingsDoc = await Settings.findOne();
    if (!settingsDoc) {
        settingsDoc = await Settings.create(clone(defaultSettings));
    }

    async function findUserByUsername(username) {
        return plain(await User.findOne({ username }).lean());
    }

    async function listNews() {
        return plain(await News.find().sort({ publishedAt: -1 }).lean());
    }

    async function findNewsById(id) {
        if (!isValidId(id)) return null;
        return plain(await News.findById(id).lean());
    }

    async function findNewsBySlug(slug) {
        return plain(await News.findOne({ slug }).lean());
    }

    async function newsSlugExists(slug, excludeId = null) {
        const query = { slug };
        if (excludeId && isValidId(excludeId)) query._id = { $ne: excludeId };
        return Boolean(await News.exists(query));
    }

    async function createNews(payload) {
        return plain(await News.create(payload));
    }

    async function updateNews(id, patch) {
        if (!isValidId(id)) return null;
        return plain(await News.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true }).lean());
    }

    async function deleteNews(id) {
        if (!isValidId(id)) return null;
        return plain(await News.findByIdAndDelete(id).lean());
    }

    async function listMembers() {
        return plain(await Member.find().sort({ order: 1, createdAt: 1 }).lean());
    }

    async function findMemberById(id) {
        if (!isValidId(id)) return null;
        return plain(await Member.findById(id).lean());
    }

    async function createMember(payload) {
        return plain(await Member.create(payload));
    }

    async function updateMember(id, patch) {
        if (!isValidId(id)) return null;
        return plain(await Member.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true }).lean());
    }

    async function deleteMember(id) {
        if (!isValidId(id)) return null;
        return plain(await Member.findByIdAndDelete(id).lean());
    }

    async function listPrograms() {
        return plain(await Program.find().sort({ createdAt: -1 }).lean());
    }

    async function findProgramById(id) {
        if (!isValidId(id)) return null;
        return plain(await Program.findById(id).lean());
    }

    async function findProgramBySlug(slug) {
        return plain(await Program.findOne({ slug }).lean());
    }

    async function programSlugExists(slug, excludeId = null) {
        const query = { slug };
        if (excludeId && isValidId(excludeId)) query._id = { $ne: excludeId };
        return Boolean(await Program.exists(query));
    }

    async function createProgram(payload) {
        return plain(await Program.create(payload));
    }

    async function updateProgram(id, patch) {
        if (!isValidId(id)) return null;
        return plain(await Program.findByIdAndUpdate(id, { $set: patch }, { new: true, runValidators: true }).lean());
    }

    async function deleteProgram(id) {
        if (!isValidId(id)) return null;
        return plain(await Program.findByIdAndDelete(id).lean());
    }

    async function listMedia() {
        return plain(await Media.find().sort({ uploadedAt: -1 }).lean());
    }

    async function findMediaById(id) {
        if (!isValidId(id)) return null;
        return plain(await Media.findById(id).lean());
    }

    async function createMedia(payload) {
        return plain(await Media.create(payload));
    }

    async function deleteMedia(id) {
        if (!isValidId(id)) return null;
        return plain(await Media.findByIdAndDelete(id).lean());
    }

    async function listMessages() {
        return plain(await Message.find().sort({ createdAt: -1 }).lean());
    }

    async function findMessageById(id) {
        if (!isValidId(id)) return null;
        return plain(await Message.findById(id).lean());
    }

    async function createMessage(payload) {
        return plain(await Message.create(payload));
    }

    async function markMessageRead(id) {
        if (!isValidId(id)) return null;
        return plain(await Message.findByIdAndUpdate(id, { $set: { status: 'read' } }, { new: true }).lean());
    }

    async function deleteMessage(id) {
        if (!isValidId(id)) return null;
        return plain(await Message.findByIdAndDelete(id).lean());
    }

    async function getSettings() {
        return plain(await Settings.findOne().lean());
    }

    async function updateSettings(patch) {
        const current = await getSettings();
        const merged = {
            ...clone(defaultSettings),
            ...(current || {}),
            ...patch,
            contact: { ...(current?.contact || {}), ...(patch.contact || {}) },
            footer: { ...(current?.footer || {}), ...(patch.footer || {}) },
            socialLinks: { ...(current?.socialLinks || {}), ...(patch.socialLinks || {}) },
            updatedAt: new Date()
        };
        delete merged._id;
        delete merged.__v;
        return plain(await Settings.findOneAndUpdate(
            {},
            { $set: merged },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        ).lean());
    }

    return {
        mode: 'mongo',
        findUserByUsername,
        listNews,
        findNewsById,
        findNewsBySlug,
        newsSlugExists,
        createNews,
        updateNews,
        deleteNews,
        listMembers,
        findMemberById,
        createMember,
        updateMember,
        deleteMember,
        listPrograms,
        findProgramById,
        findProgramBySlug,
        programSlugExists,
        createProgram,
        updateProgram,
        deleteProgram,
        listMedia,
        findMediaById,
        createMedia,
        deleteMedia,
        listMessages,
        findMessageById,
        createMessage,
        markMessageRead,
        deleteMessage,
        getSettings,
        updateSettings
    };
}

module.exports = { create };
