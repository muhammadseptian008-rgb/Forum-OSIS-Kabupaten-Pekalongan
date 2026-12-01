import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Mail, Trash2, Check, Clock, User, MessageSquare } from 'lucide-react';
import api from '../../api/api';

const AdminMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const res = await api.get('/messages');
            setMessages(res.data);
        } catch (err) {
            console.error('Error fetching messages:', err);
        } finally {
            setLoading(false);
        }
    };

    const [deleteStatus, setDeleteStatus] = useState(null);

    const handleDelete = async (id) => {
        try {
            await api.delete(`/messages/${id}`);
            setMessages(messages.filter(m => m._id !== id));
            setDeleteStatus('Pesan berhasil dihapus!');
            setTimeout(() => setDeleteStatus(null), 3000);
        } catch (err) {
            console.error('Delete error:', err);
            setDeleteStatus('Gagal: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleMarkAsRead = async (id) => {
        try {
            await api.patch(`/messages/${id}/read`);
            setMessages(messages.map(m => m._id === id ? { ...m, status: 'read' } : m));
        } catch (err) {
            console.error('Error marking as read:', err);
        }
    };

    return (
        <AdminLayout title="Pesan Masuk">
            <div style={{ marginBottom: '30px' }}>
                <p style={{ color: '#666' }}>Kelola pesan yang dikirimkan oleh pengunjung melalui formulir kontak.</p>
            </div>

            {deleteStatus && (
                <div style={{ padding: '15px', backgroundColor: '#d1fae5', color: '#065f46', borderRadius: '8px', marginBottom: '20px', fontWeight: 'bold' }}>
                    {deleteStatus}
                </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '50px', backgroundColor: 'white', borderRadius: '12px' }}>
                        <p>Memuat pesan...</p>
                    </div>
                ) : messages.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '50px', backgroundColor: 'white', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                        <MessageSquare size={48} color="#ccc" style={{ marginBottom: '15px' }} />
                        <p style={{ color: '#999' }}>Tidak ada pesan masuk.</p>
                    </div>
                ) : messages.map((m) => (
                    <div key={m._id} style={{
                        backgroundColor: 'white',
                        padding: '25px',
                        borderRadius: '12px',
                        boxShadow: 'var(--shadow-sm)',
                        borderLeft: m.status === 'unread' ? '5px solid var(--accent)' : '5px solid #eee',
                        transition: 'all 0.3s ease'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <User size={20} color="var(--accent)" />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '2px' }}>{m.name}</h4>
                                    <p style={{ fontSize: '13px', color: '#666' }}>{m.email}</p>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: '12px', color: '#999', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <Clock size={12} /> {new Date(m.createdAt).toLocaleString()}
                                </p>
                                {m.status === 'unread' && (
                                    <span style={{ fontSize: '10px', backgroundColor: 'var(--accent)', color: 'white', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold', textTransform: 'uppercase', marginTop: '5px', display: 'inline-block' }}>Baru</span>
                                )}
                            </div>
                        </div>

                        <div style={{ padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '8px', marginBottom: '20px' }}>
                            <p style={{ fontWeight: '700', fontSize: '14px', marginBottom: '8px', color: 'var(--dark-blue)' }}>Subjek: {m.subject}</p>
                            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#444' }}>{m.message}</p>
                        </div>

                        <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                            {m.status === 'unread' && (
                                <button
                                    onClick={() => handleMarkAsRead(m._id)}
                                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', backgroundColor: '#eef2ff', color: 'var(--accent)', borderRadius: '6px', fontSize: '13px', fontWeight: '600' }}
                                >
                                    <Check size={16} /> Tandai Dibaca
                                </button>
                            )}
                            <button
                                onClick={(e) => { e.preventDefault(); handleDelete(m._id); }}
                                style={{ position: 'relative', zIndex: 9999, display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', backgroundColor: '#fff1f2', color: '#e11d48', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
                            >
                                <Trash2 size={16} /> Hapus
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
};

export default AdminMessages;
