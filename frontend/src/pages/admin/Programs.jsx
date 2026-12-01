import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Plus, Edit, Trash2, Calendar, X } from 'lucide-react';
import api from '../../api/api';

const ProgramManagement = () => {
    const [programs, setPrograms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProgram, setSelectedProgram] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        description: '',
        shortDesc: '',
        date: '',
        location: '',
        status: 'planned',
        progress: 0,
        image: ''
    });

    useEffect(() => {
        fetchPrograms();
    }, []);

    const fetchPrograms = async () => {
        try {
            const res = await api.get('/programs');
            setPrograms(res.data);
        } catch (err) {
            console.error('Error fetching programs:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (prog = null) => {
        if (prog) {
            setSelectedProgram(prog);
            setFormData({
                title: prog.title || '',
                slug: prog.slug || '',
                description: prog.description || '',
                shortDesc: prog.shortDesc || '',
                date: prog.date || '',
                location: prog.location || '',
                status: prog.status || 'planned',
                progress: prog.progress || 0,
                image: prog.image || ''
            });
        } else {
            setSelectedProgram(null);
            setFormData({
                title: '', slug: '', description: '', shortDesc: '', date: '', location: '', status: 'planned', progress: 0, image: ''
            });
        }
        setSelectedFile(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();

            // Generate slug if empty
            const slug = formData.slug || formData.title.toLowerCase().replace(/ /g, '-');

            data.append('title', formData.title);
            data.append('slug', slug);
            data.append('description', formData.description);
            data.append('shortDesc', formData.shortDesc);
            data.append('date', formData.date);
            data.append('location', formData.location);
            data.append('status', formData.status);
            data.append('progress', formData.progress);

            if (selectedFile) {
                data.append('image', selectedFile);
            } else if (formData.image) {
                data.append('image', formData.image);
            }

            if (selectedProgram) {
                await api.put(`/programs/${selectedProgram._id}`, data);
            } else {
                await api.post('/programs', data);
            }
            setIsModalOpen(false);
            fetchPrograms();
        } catch (err) {
            alert(err.response?.data?.message || 'Gagal menyimpan program');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Hapus program ini?')) {
            try {
                await api.delete(`/programs/${id}`);
                fetchPrograms();
            } catch (err) {
                alert('Gagal menghapus program');
            }
        }
    };

    return (
        <AdminLayout title="Manajemen Program Kerja">
            <div style={{
                display: 'flex',
                flexDirection: window.innerWidth < 768 ? 'column' : 'row',
                justifyContent: 'space-between',
                alignItems: window.innerWidth < 768 ? 'flex-start' : 'center',
                marginBottom: '30px',
                gap: '20px'
            }}>
                <p style={{ color: '#666' }}>Kelola program kerja dan event Forum OSIS Kabupaten Pekalongan.</p>
                <button
                    onClick={() => handleOpenModal()}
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
                    <Plus size={18} /> Tambah Program
                </button>
            </div>

            <div className="admin-table-container" style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f9f9f9', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Nama Program</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Status</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Progress</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="4" style={{ padding: '30px', textAlign: 'center' }}>Loading...</td></tr>
                        ) : programs.length === 0 ? (
                            <tr><td colSpan="4" style={{ padding: '30px', textAlign: 'center' }}>Belum ada program.</td></tr>
                        ) : programs.map((p) => (
                            <tr key={p._id} style={{ borderBottom: '1px solid #f9f9f9', fontSize: '14px' }}>
                                <td style={{ padding: '15px 20px' }}>
                                    <div style={{ fontWeight: '700', color: 'var(--dark-blue)' }}>{p.title}</div>
                                    <div style={{ fontSize: '12px', color: '#888' }}><Calendar size={12} style={{ marginRight: '5px' }} /> {p.date}</div>
                                </td>
                                <td style={{ padding: '15px 20px' }}>
                                    <span style={{ padding: '4px 10px', borderRadius: '20px', backgroundColor: p.status === 'completed' ? '#dcfce7' : '#fef9c3', color: p.status === 'completed' ? '#166534' : '#854d0e', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase' }}>
                                        {p.status}
                                    </span>
                                </td>
                                <td style={{ padding: '15px 20px' }}>{p.progress}%</td>
                                <td style={{ padding: '15px 20px', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                                        <button onClick={() => handleOpenModal(p)} style={{ color: '#f39c12', background: 'none', cursor: 'pointer' }}><Edit size={18} /></button>
                                        <button onClick={() => handleDelete(p._id)} style={{ color: '#e74c3c', background: 'none', cursor: 'pointer' }}><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="admin-mobile-cards" style={{ display: 'none' }}>
                {programs.map((p) => (
                    <div key={p._id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', marginBottom: '15px', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ fontWeight: '700', marginBottom: '5px' }}>{p.title}</div>
                        <div style={{ fontSize: '12px', color: '#888', marginBottom: '15px' }}>{p.date}</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f5f5f5', paddingTop: '10px' }}>
                            <span style={{ padding: '3px 8px', borderRadius: '10px', backgroundColor: '#e6f3ff', color: 'var(--accent)', fontSize: '10px', fontWeight: '800' }}>{p.status.toUpperCase()}</span>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button onClick={() => handleOpenModal(p)} style={{ color: '#f39c12', background: 'none' }}><Edit size={18} /></button>
                                <button onClick={() => handleDelete(p._id)} style={{ color: '#e74c3c', background: 'none' }}><Trash2 size={18} /></button>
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

            {/* Modal Form */}
            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
                    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '16px', width: '600px', maxWidth: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px' }}>{selectedProgram ? 'Edit Program' : 'Tambah Program'}</h3>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Judul Program</label>
                                <input type="text" required style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Ringkasan (Short Description)</label>
                                <input type="text" required style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.shortDesc} onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth < 480 ? '1fr' : '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Tanggal</label>
                                    <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Lokasi</label>
                                    <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth < 480 ? '1fr' : '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Status</label>
                                    <select style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                                        <option value="planned">Direncanakan</option>
                                        <option value="ongoing">Berjalan</option>
                                        <option value="completed">Selesai</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Progress (%)</label>
                                    <input type="number" min="0" max="100" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.progress} onChange={(e) => setFormData({ ...formData, progress: e.target.value })} />
                                </div>
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Foto Program (Max 30MB)</label>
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
                                    value={formData.image || ''}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                />
                                {selectedProgram?.image && !selectedFile && <p style={{ fontSize: '12px', color: '#666', marginTop: '5px', wordBreak: 'break-all' }}>File saat ini: {selectedProgram.image}</p>}
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: '#f5f5f5', fontWeight: '700' }}>Batal</button>
                                <button type="submit" style={{ flex: 2, padding: '12px', borderRadius: '8px', backgroundColor: 'var(--accent)', color: 'white', fontWeight: 'bold' }}>Simpan Program</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default ProgramManagement;
