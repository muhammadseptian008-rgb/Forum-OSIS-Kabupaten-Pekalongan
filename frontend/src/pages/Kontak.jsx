import React, { useState } from 'react';
import api from '../api/api';
import useSettings from '../hooks/useSettings';

const Kontak = () => {
    const settings = useSettings();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', msg: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', msg: '' });
        try {
            await api.post('/messages', formData);
            setStatus({ type: 'success', msg: 'Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda.' });
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            setStatus({ type: 'error', msg: err.response?.data?.message || 'Gagal mengirim pesan. Silakan coba lagi.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ paddingTop: '150px', paddingBottom: '100px', minHeight: '80vh' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h1 style={{ fontSize: '42px', marginBottom: '20px', color: 'var(--dark-blue)' }}>Hubungi Kami</h1>
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-secondary)', fontSize: '18px' }}>
                        Punya pertanyaan tentang program kami atau ingin menjalin kerjasama? <br />
                        Silakan hubungi kami melalui formulir di bawah ini.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '50px',
                    alignItems: 'start'
                }}>
                    {/* Info Kontak */}
                    <div style={{
                        backgroundColor: 'white',
                        padding: '40px',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-lg)'
                    }}>
                        <h3 style={{ marginBottom: '30px', fontSize: '24px' }}>Informasi Kontak</h3>

                        <div style={{ marginBottom: '25px', display: 'flex', gap: '20px' }}>
                            <div style={{ width: '45px', height: '45px', backgroundColor: '#eef2ff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <span role="img" aria-label="location" style={{ fontSize: '20px' }}>📍</span>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px' }}>Alamat</h4>
                                <p style={{ color: '#666', fontSize: '14px' }}>{settings.contact.address}</p>
                            </div>
                        </div>

                        <div style={{ marginBottom: '25px', display: 'flex', gap: '20px' }}>
                            <div style={{ width: '45px', height: '45px', backgroundColor: '#eef2ff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <span role="img" aria-label="email" style={{ fontSize: '20px' }}>📧</span>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px' }}>Email Resmi</h4>
                                <p style={{ color: '#666', fontSize: '14px' }}>{settings.contact.email}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '20px' }}>
                            <div style={{ width: '45px', height: '45px', backgroundColor: '#eef2ff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <span role="img" aria-label="phone" style={{ fontSize: '20px' }}>📞</span>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px' }}>Telepon / WhatsApp</h4>
                                <p style={{ color: '#666', fontSize: '14px' }}>{settings.contact.phone}</p>
                            </div>
                        </div>
                    </div>

                    {/* Form Kontak */}
                    <div style={{
                        backgroundColor: 'white',
                        padding: '40px',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-lg)'
                    }}>
                        <h3 style={{ marginBottom: '30px', fontSize: '24px' }}>Kirim Pesan</h3>

                        {status.msg && (
                            <div style={{
                                padding: '15px',
                                borderRadius: '8px',
                                marginBottom: '20px',
                                backgroundColor: status.type === 'success' ? '#dcfce7' : '#fee2e2',
                                color: status.type === 'success' ? '#166534' : '#991b1b',
                                fontSize: '14px',
                                fontWeight: '500'
                            }}>
                                {status.msg}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', marginBottom: '20px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Nama Lengkap</label>
                                    <input
                                        type="text"
                                        required
                                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', outlineColor: 'var(--accent)' }}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Ketik nama Anda..."
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Email Aktif</label>
                                    <input
                                        type="email"
                                        required
                                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', outlineColor: 'var(--accent)' }}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="email@contoh.com"
                                    />
                                </div>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Subjek (Opsional)</label>
                                <input
                                    type="text"
                                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', outlineColor: 'var(--accent)' }}
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    placeholder="Apa topik pesan Anda?"
                                />
                            </div>

                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Isi Pesan</label>
                                <textarea
                                    required
                                    rows="5"
                                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', outlineColor: 'var(--accent)', resize: 'vertical' }}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Tuliskan pesan Anda di sini..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    padding: '15px',
                                    backgroundColor: 'var(--accent)',
                                    color: 'white',
                                    borderRadius: '8px',
                                    fontWeight: '700',
                                    fontSize: '16px',
                                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)',
                                    opacity: loading ? 0.7 : 1
                                }}
                            >
                                {loading ? 'Mengirim...' : 'Kirim Pesan Sekarang'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Kontak;
