let impl = null;
let mode = 'uninitialized';

const METHODS = [
    'findUserByUsername',
    'listNews', 'findNewsById', 'findNewsBySlug', 'newsSlugExists', 'createNews', 'updateNews', 'deleteNews',
    'listMembers', 'findMemberById', 'createMember', 'updateMember', 'deleteMember',
    'listPrograms', 'findProgramById', 'findProgramBySlug', 'programSlugExists', 'createProgram', 'updateProgram', 'deleteProgram',
    'listMedia', 'findMediaById', 'createMedia', 'deleteMedia',
    'listMessages', 'findMessageById', 'createMessage', 'markMessageRead', 'deleteMessage',
    'getSettings', 'updateSettings'
];

const store = {};

for (const method of METHODS) {
    store[method] = (...args) => {
        if (!impl) {
            return Promise.reject(new Error('Basis data belum diinisialisasi.'));
        }
        return impl[method](...args);
    };
}

store.init = async function init() {
    const uri = (process.env.MONGODB_URI || '').trim();
    const forceJson = process.env.USE_MEMORY_DB === 'true' || !uri;

    if (!forceJson) {
        try {
            impl = await require('./mongo-store').create(uri);
            mode = 'mongo';
            return mode;
        } catch (err) {
            if (process.env.NODE_ENV === 'production' && process.env.USE_MEMORY_DB !== 'true') {
                throw new Error(`Gagal terhubung ke MongoDB: ${err.message}`);
            }
            console.error('Gagal terhubung ke MongoDB:', err.message);
            console.error('Menggunakan penyimpanan file lokal (data/db.json) sebagai fallback.');
        }
    }

    impl = await require('./json-store').create();
    mode = 'json';
    return mode;
};

store.getMode = () => mode;

store.close = async function close() {
    if (mode === 'mongo') {
        await require('mongoose').disconnect();
    }
};

module.exports = store;
