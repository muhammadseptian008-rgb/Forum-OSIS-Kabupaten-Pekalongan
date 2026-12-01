import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Plus, Trash2, Image as ImageIcon, Video, X } from 'lucide-react';
import api, { assetUrl } from '../../api/api';

const MediaManagement = () => {
    const [mediaItems, setMediaItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        type: 'photo',
        url: ''
    });

    useEffect(() => {
        fetchMedia();
    }, []);

    const fetchMedia = async () => {
        try {
            const res = await api.get('/media');
            setMediaItems(res.data);
        } catch (err) {
            console.error('Error fetching media:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('type', formData.type);

            if (selectedFile) {
                data.append('file', selectedFile);
            } else {
                data.append('url', formData.url);
            }

            await api.post('/media', data);

            setIsModalOpen(false);
            setFormData({ title: '', type: 'photo', url: '' });
            setSelectedFile(null);
            fetchMedia();
        } catch (err) {
            alert(err.response?.data?.message || 'Gagal mengunggah media');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Hapus media ini?')) {
            try {
                await api.delete(`/media/${id}`);
                fetchMedia();
            } catch (err) {
                alert('Gagal menghapus media');
            }
        }
    };

    return (
        <AdminLayout title="Galeri Media">
            <div style={{
                display: 'flex',
                flexDirection: window.innerWidth < 768 ? 'column' : 'row',
                justifyContent: 'space-between',
                alignItems: window.innerWidth < 768 ? 'flex-start' : 'center',
                marginBottom: '30px',
                gap: '20px'
            }}>
                <p style={{ color: '#666' }}>Kelola dokumentasi foto dan video kegiatan Forum OSIS Kabupaten Pekalongan.</p>
                <button
                    onClick={() => setIsModalOpen(true)}
                    style={{
                        backgroundColor: 'var(--accent)',
                        color: 'white',
                        padding: '12px 24px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        fontWeight: 'bold',
                        gap: '8px',
                        width: window.innerWidth < 768 ? '100%' : 'auto',
                        justifyContent: 'center'
                    }}
                >
                    <Plus size={18} /> Tambah Media
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                {loading ? (
                    <p>Loading...</p>
                ) : mediaItems.length === 0 ? (
                    <p>Belum ada media.</p>
                ) : mediaItems.map((m) => (
                    <div key={m._id} style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', aspectRatio: '1', backgroundColor: '#f5f5f5' }}>
                        {m.type === 'video' ? (
                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' }}>
                                <video src={assetUrl(m.url)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
                                    <Video size={40} color="white" style={{ opacity: 0.7 }} />
                                </div>
                            </div>
                        ) : (
                            <img
                                src={assetUrl(m.url) || '/placeholder.svg'}
                                alt={m.title || 'Media'}
                                loading="lazy"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        )}
                        <div style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: 'rgba(255,255,255,0.9)', padding: '5px', borderRadius: '6px' }}>
                            {m.type === 'video' ? <Video size={14} color="var(--accent)" /> : <ImageIcon size={14} color="var(--accent)" />}
                        </div>
                        <button
                            onClick={() => handleDelete(m._id)}
                            style={{ position: 'absolute', bottom: '10px', right: '10px', backgroundColor: 'rgba(231, 76, 60, 0.9)', color: 'white', padding: '8px', borderRadius: '50%', cursor: 'pointer' }}
                        >
                            <Trash2 size={16} />
                        </button>
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '10px', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', color: 'white', fontSize: '11px', fontWeight: '600' }}>
                            {m.title}
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
                    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '16px', width: '450px', maxWidth: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px' }}>Tambah Media Baru</h3>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Judul</label>
                                <input type="text" required style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Tipe</label>
                                <select style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                                    <option value="photo">Foto</option>
                                    <option value="video">Video</option>
                                </select>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>
                                    {formData.type === 'photo' ? 'Pilih Foto (Max 30MB)' : 'File Video Tidak Didukung'}
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    style={{ width: '100%', display: formData.type === 'photo' ? 'block' : 'none' }}
                                    onChange={(e) => setSelectedFile(e.target.files[0])}
                                />
                                {formData.type === 'video' && (
                                    <div style={{ padding: '10px', backgroundColor: '#fff3cd', color: '#856404', borderRadius: '8px', fontSize: '12px', border: '1px solid #ffeeba' }}>
                                        Untuk video, silakan masukkan URL (YouTube, Cloudinary, dsb) pada kolom di bawah.
                                    </div>
                                )}
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <p style={{ fontSize: '12px', color: '#888', textAlign: 'center', margin: '15px 0' }}>— ATAU —</p>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>URL Media (Link Eksternal)</label>
                                <input
                                    type="text"
                                    placeholder="https://example.com/item.jpg"
                                    style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                                    value={formData.url}
                                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                    disabled={!!selectedFile}
                                />
                            </div>
                            <button type="submit" style={{ width: '100%', padding: '12px', marginTop: '20px', backgroundColor: 'var(--accent)', color: 'white', borderRadius: '8px', fontWeight: 'bold' }}>Tambahkan Media</button>
                            <button type="button" onClick={() => setIsModalOpen(false)} style={{ width: '100%', padding: '10px', marginTop: '10px', background: 'none', color: '#888' }}>Batal</button>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default MediaManagement;
