import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Plus, Edit, Trash2, Eye, X } from 'lucide-react';
import api from '../../api/api';

const NewsManagement = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentItem, setCurrentItem] = useState({ title: '', category: 'berita', excerpt: '', content: '', image: '' });
    const [selectedFile, setSelectedFile] = useState(null);

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            const res = await api.get('/news');
            setNews(res.data);
        } catch (err) {
            console.error('Error fetching news:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus berita ini?')) {
            try {
                await api.delete(`/news/${id}`);
                fetchNews();
            } catch (err) {
                alert('Gagal menghapus berita');
            }
        }
    };

    const handleEdit = (item) => {
        setCurrentItem(item);
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('title', currentItem.title);
            formData.append('category', currentItem.category);
            formData.append('content', currentItem.content);
            if (currentItem.excerpt) {
                formData.append('excerpt', currentItem.excerpt);
            }
            if (selectedFile) {
                formData.append('image', selectedFile);
            } else if (currentItem.image) {
                formData.append('image', currentItem.image);
            }

            if (currentItem._id) {
                await api.put(`/news/${currentItem._id}`, formData);
            } else {
                await api.post('/news', formData);
            }

            setIsModalOpen(false);
            fetchNews();
            setCurrentItem({ title: '', category: 'berita', excerpt: '', content: '', image: '' });
            setSelectedFile(null);
        } catch (err) {
            alert(err.response?.data?.message || 'Gagal menyimpan berita');
        }
    };

    return (
        <AdminLayout title="Manajemen Berita">
            <div style={{
                display: 'flex',
                flexDirection: window.innerWidth < 768 ? 'column' : 'row',
                justifyContent: 'space-between',
                alignItems: window.innerWidth < 768 ? 'flex-start' : 'center',
                marginBottom: '30px',
                gap: '20px'
            }}>
                <p style={{ color: '#666', maxWidth: '600px' }}>Kelola semua berita dan pengumuman yang tampil di website Forum OSIS Kabupaten Pekalongan.</p>
                <button
                    onClick={() => {
                        setCurrentItem({ title: '', category: 'berita', excerpt: '', content: '', image: '' });
                        setIsModalOpen(true);
                    }}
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
                    <Plus size={18} />
                    Tambah Berita
                </button>
            </div>

            {/* Desktop Table */}
            <div className="admin-table-container" style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f9f9f9', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Judul Berita</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Kategori</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Tanggal</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="4" style={{ padding: '30px', textAlign: 'center' }}>Loading...</td></tr>
                        ) : news.length === 0 ? (
                            <tr><td colSpan="4" style={{ padding: '30px', textAlign: 'center' }}>Belum ada berita.</td></tr>
                        ) : news.map((item) => (
                            <tr key={item._id} style={{ borderBottom: '1px solid #f9f9f9', fontSize: '14px' }}>
                                <td style={{ padding: '15px 20px', fontWeight: '500' }}>{item.title}</td>
                                <td style={{ padding: '15px 20px' }}>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '20px',
                                        backgroundColor: '#e6f3ff',
                                        color: '#4a90e2',
                                        fontSize: '12px',
                                        fontWeight: '700',
                                        textTransform: 'capitalize'
                                    }}>
                                        {item.category}
                                    </span>
                                </td>
                                <td style={{ padding: '15px 20px' }}>{new Date(item.publishedAt).toLocaleDateString()}</td>
                                <td style={{ padding: '15px 20px', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                                        <button onClick={() => handleEdit(item)} style={{ color: '#f39c12', background: 'none', cursor: 'pointer' }}><Edit size={18} /></button>
                                        <button
                                            onClick={() => handleDelete(item._id)}
                                            style={{ color: '#e74c3c', background: 'none', cursor: 'pointer' }}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards (Simplified CSS-driven approach would be better but keeping it consistent) */}
            <div className="admin-mobile-cards" style={{ display: 'none' }}>
                {news.map((item) => (
                    <div key={item._id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', marginBottom: '15px', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ fontWeight: '700', marginBottom: '10px' }}>{item.title}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '12px', color: '#888' }}>{new Date(item.publishedAt).toLocaleDateString()}</span>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button onClick={() => handleEdit(item)} style={{ color: '#f39c12', background: 'none' }}><Edit size={18} /></button>
                                <button onClick={() => handleDelete(item._id)} style={{ color: '#e74c3c', background: 'none' }}><Trash2 size={18} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 768px) {
                    .admin-table-container { display: none; }
                    .admin-mobile-cards { display: block !important; }
                }
            `}} />

            {/* Modal */}
            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
                    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '15px', width: '600px', maxWidth: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px' }}>{currentItem._id ? 'Edit Berita' : 'Tambah Berita Baru'}</h3>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Judul Berita</label>
                                <input
                                    type="text"
                                    required
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                                    value={currentItem.title}
                                    onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Kategori</label>
                                <select
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                                    value={currentItem.category}
                                    onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })}
                                >
                                    <option value="berita">Berita</option>
                                    <option value="pengumuman">Pengumuman</option>
                                    <option value="prestasi">Prestasi</option>
                                    <option value="kegiatan">Kegiatan</option>
                                </select>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Ringkasan (Opsional)</label>
                                <textarea
                                    rows="2"
                                    maxLength="300"
                                    placeholder="Kosongkan untuk membuat ringkasan otomatis dari konten."
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                                    value={currentItem.excerpt || ''}
                                    onChange={(e) => setCurrentItem({ ...currentItem, excerpt: e.target.value })}
                                ></textarea>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Konten</label>
                                <textarea
                                    required
                                    rows="6"
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
                                    value={currentItem.content}
                                    onChange={(e) => setCurrentItem({ ...currentItem, content: e.target.value })}
                                ></textarea>
                            </div>
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Foto (Max 30MB)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    style={{ width: '100%' }}
                                    onChange={(e) => setSelectedFile(e.target.files[0])}
                                />
                                <input
                                    type="text"
                                    placeholder="atau tempel URL gambar (https://...)"
                                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', marginTop: '8px' }}
                                    value={currentItem.image || ''}
                                    onChange={(e) => setCurrentItem({ ...currentItem, image: e.target.value })}
                                />
                                {currentItem.image && !selectedFile && (
                                    <p style={{ fontSize: '12px', color: '#666', marginTop: '5px', wordBreak: 'break-all' }}>Gambar saat ini: {currentItem.image}</p>
                                )}
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '12px', backgroundColor: '#f5f5f5', borderRadius: '8px', fontWeight: '700' }}>
                                    Batal
                                </button>
                                <button type="submit" style={{ flex: 2, padding: '12px', backgroundColor: 'var(--accent)', color: 'white', borderRadius: '8px', fontWeight: '700' }}>
                                    Simpan Berita
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default NewsManagement;
