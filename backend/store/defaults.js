// Nilai awal basis data. Dipakai oleh JSON store maupun MongoDB store.
const defaultSettings = {
    siteName: 'Forum OSIS Kabupaten Pekalongan',
    heroTitle: 'Wadah Aspirasi & Sinergi OSIS Se-Kabupaten',
    heroSubtitle: 'Membangun kolaborasi strategis antar pengurus OSIS se-Kabupaten Pekalongan.',
    aboutText: 'Forum OSIS Kabupaten Pekalongan (FOSIS) adalah wadah pemersatu dan silaturahmi antar pengurus Organisasi Siswa Intra Sekolah (OSIS) dari berbagai SMA/SMK/MA sederajat di seluruh Kabupaten Pekalongan. Kami hadir untuk mensinergikan potensi pelajar, memfasilitasi pertukaran ide, dan berkolaborasi dalam karya-karya nyata yang bermanfaat bagi kemajuan pendidikan dan masyarakat.',
    contact: {
        email: 'forumosiskabpekalongan@gmail.com',
        phone: '081234567890',
        address: 'Jl. Raya Pekalongan No. 1, Kabupaten Pekalongan',
        instagram: '@forumosis_kabpekalongan'
    },
    footer: {
        description: 'Mewujudkan visi sekolah melalui kooperasi dan inovasi siswa yang kompeten, kreatif, dan siap menghadapi tantangan masa depan.'
    },
    updatedAt: null
};

const emptyDatabase = () => ({
    users: [],
    news: [],
    members: [],
    programs: [],
    media: [],
    messages: [],
    settings: JSON.parse(JSON.stringify(defaultSettings))
});

const clone = (value) => JSON.parse(JSON.stringify(value));

module.exports = { defaultSettings, emptyDatabase, clone };
