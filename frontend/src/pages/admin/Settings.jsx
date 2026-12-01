import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Save, Globe, Info, Mail, Phone, Instagram } from 'lucide-react';
import api from '../../api/api';
import { invalidateSettingsCache } from '../../hooks/useSettings';

const SettingsPage = () => {
    const [settings, setSettings] = useState({
        siteName: '',
        heroTitle: '',
        heroSubtitle: '',
        aboutText: '',
        contact: {
            email: '',
            phone: '',
            address: '',
            instagram: ''
        }
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await api.get('/settings');
            if (res.data) setSettings(res.data);
        } catch (err) {
            console.error('Error fetching settings:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await api.put('/settings', settings);
            invalidateSettingsCache();
            setSettings(res.data);
            alert('Pengaturan berhasil disimpan');
        } catch (err) {
            alert('Gagal menyimpan pengaturan');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return null;

    return (
        <AdminLayout title="Pengaturan Website">
            <div style={{ maxWidth: '800px' }}>
                <p style={{ color: '#666', marginBottom: '30px' }}>Konfigurasi informasi dasar website Forum OSIS Kabupaten Pekalongan.</p>

                <form onSubmit={handleSave}>
                    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', marginBottom: '30px' }}>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: 'var(--dark-blue)' }}>
                            <Globe size={18} /> Identitas Website
                        </h4>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Nama Situs</label>
                            <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fcfcfc' }} value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} />
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Hero Title (Landing Page)</label>
                            <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fcfcfc' }} value={settings.heroTitle || ''} onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })} />
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Hero Subtitle</label>
                            <textarea rows="2" style={{ width: '100%', padding: '12px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fcfcfc' }} value={settings.heroSubtitle || ''} onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })} ></textarea>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Tentang Kami</label>
                            <textarea rows="5" style={{ width: '100%', padding: '12px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#fcfcfc' }} value={settings.aboutText || ''} onChange={(e) => setSettings({ ...settings, aboutText: e.target.value })} ></textarea>
                        </div>
                    </div>

                    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', marginBottom: '30px' }}>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: 'var(--dark-blue)' }}>
                            <Mail size={18} /> Informasi Kontak & Sosial Media
                        </h4>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Email</label>
                                <input type="email" style={{ width: '100%', padding: '12px', border: '1px solid #eee', borderRadius: '8px' }} value={settings.contact.email || ''} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact, email: e.target.value } })} />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Telepon</label>
                                <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #eee', borderRadius: '8px' }} value={settings.contact.phone || ''} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact, phone: e.target.value } })} />
                            </div>
                            <div style={{ marginBottom: '20px', gridColumn: '1 / -1' }}>
                                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Alamat</label>
                                <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #eee', borderRadius: '8px' }} value={settings.contact.address || ''} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact, address: e.target.value } })} />
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: 'bold' }}>Instagram (Username)</label>
                            <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #eee', borderRadius: '8px' }} value={settings.contact.instagram || ''} onChange={(e) => setSettings({ ...settings, contact: { ...settings.contact, instagram: e.target.value } })} />
                        </div>
                    </div>

                    <button type="submit" disabled={saving} style={{
                        backgroundColor: 'var(--accent)',
                        color: 'white',
                        padding: '15px 40px',
                        borderRadius: '30px',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        boxShadow: '0 8px 20px rgba(74, 144, 226, 0.3)',
                        opacity: saving ? 0.7 : 1
                    }}>
                        <Save size={18} />
                        {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </button>
                </form>
            </div>
        </AdminLayout>
    );
};

export default SettingsPage;
