import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Plus, Edit, Trash2, User, X } from 'lucide-react';
import api, { assetUrl } from '../../api/api';

const MemberManagement = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        position: '',
        class: '',
        bio: '',
        order: 0,
        photo: ''
    });

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const res = await api.get('/members');
            setMembers(res.data);
        } catch (err) {
            console.error('Error fetching members:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (member = null) => {
        if (member) {
            setSelectedMember(member);
            setFormData({
                name: member.name || '',
                position: member.position || '',
                class: member.class || '',
                bio: member.bio || '',
                order: member.order || 0,
                photo: member.photo || member.image || ''
            });
        } else {
            setSelectedMember(null);
            setFormData({
                name: '',
                position: '',
                class: '',
                bio: '',
                order: 0,
                photo: ''
            });
        }
        setSelectedFile(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('position', formData.position);
            data.append('class', formData.class);
            data.append('bio', formData.bio);
            data.append('order', formData.order);

            if (selectedFile) {
                data.append('image', selectedFile);
            } else if (formData.photo) {
                data.append('photo', formData.photo);
            }

            if (selectedMember) {
                await api.put(`/members/${selectedMember._id}`, data);
            } else {
                await api.post('/members', data);
            }

            setIsModalOpen(false);
            fetchMembers();
        } catch (err) {
            alert(err.response?.data?.message || 'Gagal menyimpan data anggota');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Hapus anggota ini?')) {
            try {
                await api.delete(`/members/${id}`);
                fetchMembers();
            } catch (err) {
                alert('Gagal menghapus data');
            }
        }
    };

    return (
        <AdminLayout title="Manajemen Anggota">
            <div style={{
                display: 'flex',
                flexDirection: window.innerWidth < 768 ? 'column' : 'row',
                justifyContent: 'space-between',
                alignItems: window.innerWidth < 768 ? 'flex-start' : 'center',
                marginBottom: '30px',
                gap: '20px'
            }}>
                <p style={{ color: '#666' }}>Kelola data pengurus Forum OSIS Kabupaten Pekalongan.</p>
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
                    <Plus size={18} />
                    Tambah Anggota
                </button>
            </div>

            <div className="admin-table-container" style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f9f9f9', borderBottom: '1px solid #eee' }}>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Foto</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Nama / Jabatan</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666' }}>Kelas</th>
                            <th style={{ padding: '15px 20px', fontSize: '14px', color: '#666', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="4" style={{ padding: '30px', textAlign: 'center' }}>Loading...</td></tr>
                        ) : members.length === 0 ? (
                            <tr><td colSpan="4" style={{ padding: '30px', textAlign: 'center' }}>Belum ada data anggota.</td></tr>
                        ) : members.map((m) => (
                            <tr key={m._id} style={{ borderBottom: '1px solid #f9f9f9', fontSize: '14px' }}>
                                <td style={{ padding: '15px 20px' }}>
                                    <img
                                        src={assetUrl(m.image || m.photo) || '/placeholder.svg'}
                                        alt={m.name}
                                        loading="lazy"
                                        style={{ width: '45px', height: '45px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #eee' }}
                                    />
                                </td>
                                <td style={{ padding: '15px 20px' }}>
                                    <div style={{ fontWeight: '700', color: 'var(--dark-blue)', marginBottom: '2px' }}>{m.name}</div>
                                    <div style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: '600' }}>{m.position}</div>
                                </td>
                                <td style={{ padding: '15px 20px' }}>{m.class}</td>
                                <td style={{ padding: '15px 20px', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                                        <button onClick={() => handleOpenModal(m)} style={{ color: '#f39c12', background: 'none', cursor: 'pointer' }}><Edit size={18} /></button>
                                        <button onClick={() => handleDelete(m._id)} style={{ color: '#e74c3c', background: 'none', cursor: 'pointer' }}><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="admin-mobile-cards" style={{ display: 'none' }}>
                {members.map((m) => (
                    <div key={m._id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', marginBottom: '15px', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '15px' }}>
                            <img
                                src={assetUrl(m.image || m.photo) || '/placeholder.svg'}
                                alt={m.name}
                                loading="lazy"
                                style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
                            />
                            <div>
                                <div style={{ fontWeight: '700' }}>{m.name}</div>
                                <div style={{ fontSize: '12px', color: 'var(--accent)' }}>{m.position}</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f5f5f5', paddingTop: '10px' }}>
                            <span style={{ fontSize: '12px', color: '#888' }}>Kelas: {m.class}</span>
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <button onClick={() => handleOpenModal(m)} style={{ color: '#f39c12', background: 'none' }}><Edit size={18} /></button>
                                <button onClick={() => handleDelete(m._id)} style={{ color: '#e74c3c', background: 'none' }}><Trash2 size={18} /></button>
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
                    <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '16px', width: '500px', maxWidth: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px' }}>{selectedMember ? 'Edit Anggota' : 'Tambah Anggota'}</h3>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', cursor: 'pointer' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Nama Lengkap</label>
                                <input type="text" required style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Jabatan</label>
                                <input type="text" required style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '5px' }}>Kelas</label>
                                <input type="text" style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }} value={formData.class} onChange={(e) => setFormData({ ...formData, class: e.target.value })} />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Foto Profil (Max 30MB)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    style={{ width: '100%' }}
                                    onChange={(e) => setSelectedFile(e.target.files[0])}
                                />
                                <input
                                    type="text"
                                    placeholder="atau tempel URL foto (https://...)"
                                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', marginTop: '8px' }}
                                    value={formData.photo || ''}
                                    onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                                />
                                {(selectedMember?.photo || selectedMember?.image) && !selectedFile && <p style={{ fontSize: '12px', color: '#666', marginTop: '5px', wordBreak: 'break-all' }}>File saat ini: {selectedMember.photo || selectedMember.image}</p>}
                            </div>
                            <div style={{ marginTop: '25px', display: 'flex', gap: '10px' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: '#f5f5f5', fontWeight: '700' }}>Batal</button>
                                <button type="submit" style={{ flex: 2, padding: '12px', borderRadius: '8px', backgroundColor: 'var(--accent)', color: 'white', fontWeight: 'bold' }}>Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default MemberManagement;
