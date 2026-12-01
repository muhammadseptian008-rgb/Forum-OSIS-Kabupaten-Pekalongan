import React, { useState, useEffect } from 'react';
import { Bell, Info } from 'lucide-react';
import api from '../../api/api';

const Announcements = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const res = await api.get('/news');
                // Filter for 'pengumuman' category
                const filtered = res.data.filter(item =>
                    item.category?.toLowerCase() === 'pengumuman'
                ).slice(0, 2); // Show top 2
                setAnnouncements(filtered);
            } catch (err) {
                console.error('Error fetching announcements:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnnouncements();
    }, []);

    if (loading || announcements.length === 0) return null;

    return (
        <section style={{ backgroundColor: '#f0f7ff', padding: '40px 0' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '20px',
                    color: 'var(--accent)'
                }}>
                    <Bell size={24} />
                    <h3 style={{ fontSize: '20px', fontWeight: '800' }}>PENGUMUMAN TERBARU</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {announcements.map((item) => (
                        <div key={item._id} style={{
                            backgroundColor: 'white',
                            padding: '20px',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-sm)',
                            borderLeft: '5px solid var(--accent)',
                            display: 'flex',
                            gap: '20px',
                            alignItems: 'center',
                            flexWrap: 'wrap'
                        }}>
                            <div style={{
                                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                                padding: '10px',
                                borderRadius: '12px',
                                color: 'var(--accent)'
                            }}>
                                <Info size={24} />
                            </div>
                            <div style={{ flex: 1, minWidth: '250px' }}>
                                <h4 style={{ fontSize: '18px', marginBottom: '5px' }}>{item.title}</h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{item.excerpt}</p>
                            </div>
                            <a href={`/berita/${item.slug}`} style={{
                                backgroundColor: 'var(--accent)',
                                color: 'white',
                                padding: '10px 20px',
                                borderRadius: '8px',
                                fontSize: '13px',
                                fontWeight: '700'
                            }}>
                                Detail
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Announcements;
