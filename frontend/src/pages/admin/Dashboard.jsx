import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Newspaper, Users, Target, Image as ImageIcon, MessageSquare } from 'lucide-react';
import api from '../../api/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [statsData, setStatsData] = useState({
        news: 0,
        members: 0,
        programs: 0,
        media: 0,
        messages: 0,
        unreadMessages: 0
    });
    const [recentActivity, setRecentActivity] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [newsRes, membersRes, programsRes, mediaRes, messagesRes] = await Promise.all([
                    api.get('/news'),
                    api.get('/members'),
                    api.get('/programs'),
                    api.get('/media'),
                    api.get('/messages')
                ]);

                setStatsData({
                    news: newsRes.data.length,
                    members: membersRes.data.length,
                    programs: programsRes.data.length,
                    media: mediaRes.data.length,
                    messages: messagesRes.data.length,
                    unreadMessages: messagesRes.data.filter(m => m.status === 'unread').length
                });

                // Combine and sort for recent activity
                const combined = [
                    ...newsRes.data.map(n => ({ type: 'Berita', title: n.title, time: n.publishedAt || n.createdAt, id: n._id })),
                    ...programsRes.data.map(p => ({ type: 'Program', title: p.title, time: p.createdAt || new Date(), id: p._id }))
                ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 5);

                setRecentActivity(combined);
            } catch (err) {
                console.error('Error fetching dashboard stats:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const stats = [
        { name: 'Total Berita', value: statsData.news, icon: Newspaper, color: '#4A90E2' },
        { name: 'Total Anggota', value: statsData.members, icon: Users, color: '#44ceb1' },
        { name: 'Total Program', value: statsData.programs, icon: Target, color: '#f39c12' },
        { name: 'Total Media', value: statsData.media, icon: ImageIcon, color: '#9b59b6' },
        { name: 'Pesan Baru', value: statsData.unreadMessages, icon: MessageSquare, color: '#e74c3c' },
    ];

    return (
        <AdminLayout title="Dashboard Overview">
            <div className="grid-4" style={{ marginBottom: '30px' }}>
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} style={{ backgroundColor: 'white', padding: '25px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '12px', backgroundColor: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '20px' }}>
                                <Icon size={24} style={{ color: stat.color }} />
                            </div>
                            <div>
                                <p style={{ color: '#888', fontSize: '14px', marginBottom: '5px' }}>{stat.name}</p>
                                <h3 style={{ fontSize: '24px', fontWeight: '700' }}>{stat.value}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: window.innerWidth <= 1024 ? '1fr' : '2fr 1fr',
                gap: '30px'
            }}>
                <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '20px' }}>Aktivitas Terbaru</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {loading ? <p>Loading activity...</p> : recentActivity.length === 0 ? (
                            <p style={{ color: '#999', fontSize: '14px' }}>Belum ada aktivitas terbaru.</p>
                        ) : recentActivity.map((act, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', paddingBottom: '15px', borderBottom: '1px solid #f9f9f9' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--accent)', marginRight: '15px' }}></div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '14px', fontWeight: '500' }}>Update {act.type}: "{act.title}"</p>
                                    <p style={{ fontSize: '12px', color: '#999' }}>{new Date(act.time).toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '20px' }}>Quick Actions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <Link to="/admin/berita" style={{ padding: '12px', backgroundColor: 'var(--accent)', color: 'white', borderRadius: '8px', fontWeight: 'bold', textAlign: 'center' }}>+ Tambah Berita</Link>
                        <Link to="/admin/anggota" style={{ padding: '12px', backgroundColor: '#eee', color: '#333', borderRadius: '8px', fontWeight: '500', textAlign: 'center' }}>+ Tambah Anggota</Link>
                        <Link to="/admin/media" style={{ padding: '12px', backgroundColor: '#eee', color: '#333', borderRadius: '8px', fontWeight: '500', textAlign: 'center' }}>+ Upload Media</Link>
                        <Link to="/admin/pesan" style={{
                            padding: '12px',
                            backgroundColor: statsData.unreadMessages > 0 ? '#fee2e2' : '#eee',
                            color: statsData.unreadMessages > 0 ? '#991b1b' : '#333',
                            borderRadius: '8px',
                            fontWeight: '500',
                            textAlign: 'center',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}>
                            <MessageSquare size={16} /> Lihat Pesan {statsData.unreadMessages > 0 && `(${statsData.unreadMessages})`}
                        </Link>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;
