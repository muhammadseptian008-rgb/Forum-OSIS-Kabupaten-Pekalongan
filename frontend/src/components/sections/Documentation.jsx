import React, { useState, useEffect } from 'react';
import api from '../../api/api';

const Documentation = () => {
    const [filter, setFilter] = useState('Semua');
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMedia = async () => {
            try {
                const res = await api.get('/media');
                setItems(res.data);
            } catch (err) {
                console.error('Error fetching media:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchMedia();
    }, []);

    const filteredItems = filter === 'Semua' ? items : items.filter(i => i.type === filter.toLowerCase());

    if (loading) return null;
    if (items.length === 0) return null;

    return (
        <section className="section-bg-blue">
            <div className="container">
                <div style={{ marginBottom: '50px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '32px', marginBottom: '15px' }}>Dokumentasi Kegiatan</h2>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '25px' }}>
                        {['Semua', 'Foto', 'Video'].map(t => (
                            <button
                                key={t}
                                onClick={() => setFilter(t)}
                                style={{
                                    padding: '10px 25px',
                                    borderRadius: '30px',
                                    backgroundColor: filter === t ? 'var(--accent)' : 'white',
                                    color: filter === t ? 'white' : 'var(--text-primary)',
                                    fontWeight: '600',
                                    fontSize: '14px',
                                    boxShadow: 'var(--shadow-sm)',
                                    border: filter === t ? 'none' : '1px solid var(--border-color)'
                                }}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{
                    columns: '3 280px',
                    columnGap: '25px',
                }}>
                    {filteredItems.map((item) => (
                        <div key={item._id} style={{
                            breakInside: 'avoid',
                            marginBottom: '25px',
                            borderRadius: 'var(--radius-md)',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow-md)',
                            position: 'relative',
                            backgroundColor: 'white',
                            transition: 'transform 0.3s ease'
                        }} className="media-card">
                            <img src={item.url} alt={item.title} style={{ width: '100%', display: 'block' }} />
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                padding: '20px 15px',
                                background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
                                color: 'white',
                                fontSize: '14px',
                                fontWeight: '500'
                            }}>
                                {item.title}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Documentation;
