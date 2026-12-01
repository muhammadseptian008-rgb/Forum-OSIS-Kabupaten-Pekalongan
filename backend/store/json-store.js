const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { emptyDatabase, defaultSettings, clone } = require('./defaults');

const DATA_FILE = process.env.DATA_FILE
    ? path.resolve(process.env.DATA_FILE)
    : path.join(__dirname, '..', 'data', 'db.json');

const newId = () => crypto.randomUUID();
const now = () => new Date().toISOString();
const sameId = (a, b) => String(a) === String(b);

function sortByDateDesc(field) {
    return (a, b) => new Date(b[field] || b.createdAt || 0) - new Date(a[field] || a.createdAt || 0);
}

async function create() {
    let data;

    try {
        data = JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
    } catch (err) {
        data = emptyDatabase();
    }

    for (const key of ['users', 'news', 'members', 'programs', 'media', 'messages']) {
        if (!Array.isArray(data[key])) data[key] = [];
    }

    data.settings = {
        ...clone(defaultSettings),
        ...(data.settings || {}),
        contact: { ...clone(defaultSettings.contact), ...((data.settings || {}).contact || {}) },
        footer: { ...clone(defaultSettings.footer), ...((data.settings || {}).footer || {}) }
    };

    const adminUsername = (process.env.ADMIN_USERNAME || 'admin').trim();
    const existingAdmin = data.users.find((user) => user.username === adminUsername);

    if (!existingAdmin) {
        const adminPassword = process.env.ADMIN_PASSWORD || crypto.randomBytes(12).toString('base64url');

        data.users.push({
            _id: newId(),
            username: adminUsername,
            password: await bcrypt.hash(adminPassword, 10),
            role: 'admin',
            createdAt: now()
        });

        if (!process.env.ADMIN_PASSWORD) {
            console.warn('ADMIN_PASSWORD belum diatur. Password admin sementara:', adminPassword);
        }
    } else if (process.env.ADMIN_PASSWORD) {
        const passwordMatches = await bcrypt.compare(process.env.ADMIN_PASSWORD, existingAdmin.password);
        if (!passwordMatches) {
            existingAdmin.password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
            console.log('Password admin disinkronkan dari ADMIN_PASSWORD.');
        }
    }

    async function persist() {
        await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
        const tempFile = `${DATA_FILE}.tmp`;
        await fs.writeFile(tempFile, JSON.stringify(data, null, 2), 'utf8');
        await fs.rename(tempFile, DATA_FILE);
    }

    await persist();

    // ---------- Users ----------
    async function findUserByUsername(username) {
        const user = data.users.find((item) => item.username === username);
        return user ? clone(user) : null;
    }

    // ---------- News ----------
    async function listNews() {
        return clone([...data.news].sort(sortByDateDesc('publishedAt')));
    }

    async function findNewsById(id) {
        const item = data.news.find((news) => sameId(news._id, id));
        return item ? clone(item) : null;
    }

    async function findNewsBySlug(slug) {
        const item = data.news.find((news) => news.slug === slug);
        return item ? clone(item) : null;
    }

    async function newsSlugExists(slug, excludeId = null) {
        return data.news.some((news) => news.slug === slug && !sameId(news._id, excludeId));
    }

    async function createNews(payload) {
        const item = {
            _id: newId(),
            views: 0,
            publishedAt: now(),
            createdAt: now(),
            updatedAt: now(),
            ...payload
        };
        data.news.push(item);
        await persist();
        return clone(item);
    }

    async function updateNews(id, patch) {
        const index = data.news.findIndex((news) => sameId(news._id, id));
        if (index === -1) return null;
        data.news[index] = { ...data.news[index], ...patch, updatedAt: now() };
        await persist();
        return clone(data.news[index]);
    }

    async function deleteNews(id) {
        const index = data.news.findIndex((news) => sameId(news._id, id));
        if (index === -1) return null;
        const [removed] = data.news.splice(index, 1);
        await persist();
        return clone(removed);
    }

    // ---------- Members ----------
    async function listMembers() {
        return clone([...data.members].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
    }

    async function findMemberById(id) {
        const item = data.members.find((member) => sameId(member._id, id));
        return item ? clone(item) : null;
    }

    async function createMember(payload) {
        const item = { _id: newId(), createdAt: now(), updatedAt: now(), ...payload };
        data.members.push(item);
        await persist();
        return clone(item);
    }

    async function updateMember(id, patch) {
        const index = data.members.findIndex((member) => sameId(member._id, id));
        if (index === -1) return null;
        data.members[index] = { ...data.members[index], ...patch, updatedAt: now() };
        await persist();
        return clone(data.members[index]);
    }

    async function deleteMember(id) {
        const index = data.members.findIndex((member) => sameId(member._id, id));
        if (index === -1) return null;
        const [removed] = data.members.splice(index, 1);
        await persist();
        return clone(removed);
    }

    // ---------- Programs ----------
    async function listPrograms() {
        return clone([...data.programs].sort(sortByDateDesc('createdAt')));
    }

    async function findProgramById(id) {
        const item = data.programs.find((program) => sameId(program._id, id));
        return item ? clone(item) : null;
    }

    async function findProgramBySlug(slug) {
        const item = data.programs.find((program) => program.slug === slug);
        return item ? clone(item) : null;
    }

    async function programSlugExists(slug, excludeId = null) {
        return data.programs.some((program) => program.slug === slug && !sameId(program._id, excludeId));
    }

    async function createProgram(payload) {
        const item = { _id: newId(), createdAt: now(), updatedAt: now(), ...payload };
        data.programs.push(item);
        await persist();
        return clone(item);
    }

    async function updateProgram(id, patch) {
        const index = data.programs.findIndex((program) => sameId(program._id, id));
        if (index === -1) return null;
        data.programs[index] = { ...data.programs[index], ...patch, updatedAt: now() };
        await persist();
        return clone(data.programs[index]);
    }

    async function deleteProgram(id) {
        const index = data.programs.findIndex((program) => sameId(program._id, id));
        if (index === -1) return null;
        const [removed] = data.programs.splice(index, 1);
        await persist();
        return clone(removed);
    }

    // ---------- Media ----------
    async function listMedia() {
        return clone([...data.media].sort(sortByDateDesc('uploadedAt')));
    }

    async function findMediaById(id) {
        const item = data.media.find((media) => sameId(media._id, id));
        return item ? clone(item) : null;
    }

    async function createMedia(payload) {
        const item = { _id: newId(), createdAt: now(), uploadedAt: now(), ...payload };
        data.media.push(item);
        await persist();
        return clone(item);
    }

    async function deleteMedia(id) {
        const index = data.media.findIndex((media) => sameId(media._id, id));
        if (index === -1) return null;
        const [removed] = data.media.splice(index, 1);
        await persist();
        return clone(removed);
    }

    // ---------- Messages ----------
    async function listMessages() {
        return clone([...data.messages].sort(sortByDateDesc('createdAt')));
    }

    async function findMessageById(id) {
        const item = data.messages.find((message) => sameId(message._id, id));
        return item ? clone(item) : null;
    }

    async function createMessage(payload) {
        const item = { _id: newId(), createdAt: now(), status: 'unread', ...payload };
        data.messages.unshift(item);
        await persist();
        return clone(item);
    }

    async function markMessageRead(id) {
        const message = data.messages.find((item) => sameId(item._id, id));
        if (!message) return null;
        message.status = 'read';
        await persist();
        return clone(message);
    }

    async function deleteMessage(id) {
        const index = data.messages.findIndex((message) => sameId(message._id, id));
        if (index === -1) return null;
        const [removed] = data.messages.splice(index, 1);
        await persist();
        return clone(removed);
    }

    // ---------- Settings ----------
    async function getSettings() {
        return clone(data.settings);
    }

    async function updateSettings(patch) {
        data.settings = {
            ...data.settings,
            ...patch,
            contact: { ...data.settings.contact, ...(patch.contact || {}) },
            footer: { ...data.settings.footer, ...(patch.footer || {}) },
            socialLinks: { ...(data.settings.socialLinks || {}), ...(patch.socialLinks || {}) },
            updatedAt: now()
        };
        await persist();
        return clone(data.settings);
    }

    return {
        mode: 'json',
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

module.exports = { create, DATA_FILE };
