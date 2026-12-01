import { useEffect, useState } from 'react';
import api from '../api/api';

export const settingsFallback = {
    siteName: 'Forum OSIS Kabupaten Pekalongan',
    heroTitle: 'Wadah Aspirasi & Sinergi OSIS Se-Kabupaten',
    heroSubtitle: 'Membangun kolaborasi strategis antar pengurus OSIS se-Kabupaten Pekalongan.',
    aboutText: 'Forum OSIS Kabupaten Pekalongan (FOSIS) adalah wadah pemersatu dan silaturahmi antar pengurus Organisasi Siswa Intra Sekolah (OSIS) dari berbagai SMA/SMK/MA sederajat di seluruh Kabupaten Pekalongan.',
    contact: {
        email: 'forumosiskabpekalongan@gmail.com',
        phone: '081234567890',
        address: 'Jl. Raya Pekalongan No. 1, Kabupaten Pekalongan',
        instagram: '@forumosis_kabpekalongan'
    },
    footer: {
        description: 'Mewujudkan visi sekolah melalui kooperasi dan inovasi siswa yang kompeten, kreatif, dan siap menghadapi tantangan masa depan.'
    }
};

let cachedSettings = null;
let pendingRequest = null;

const mergeSettings = (data) => ({
    ...settingsFallback,
    ...(data || {}),
    contact: { ...settingsFallback.contact, ...((data || {}).contact || {}) },
    footer: { ...settingsFallback.footer, ...((data || {}).footer || {}) }
});

export const invalidateSettingsCache = () => {
    cachedSettings = null;
    pendingRequest = null;
};

export default function useSettings() {
    const [settings, setSettings] = useState(cachedSettings || mergeSettings(null));

    useEffect(() => {
        let active = true;

        if (cachedSettings) {
            setSettings(cachedSettings);
            return () => { active = false; };
        }

        if (!pendingRequest) {
            pendingRequest = api.get('/settings')
                .then((response) => mergeSettings(response.data))
                .catch(() => mergeSettings(null))
                .finally(() => { pendingRequest = null; });
        }

        pendingRequest.then((value) => {
            if (!active) return;
            cachedSettings = value;
            setSettings(value);
        });

        return () => { active = false; };
    }, []);

    return settings;
}
