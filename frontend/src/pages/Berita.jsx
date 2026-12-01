import React, { useState, useEffect } from 'react';
import api, { assetUrl } from '../api/api';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Berita = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/news').then(res => {
            setNews(res.data);
            setLoading(false);
        });
    }, []);

    return (
        <div style={{ paddingTop: '100px', minHeight: '80vh' }}>
            <section className="section-bg-white">
                <div className="container">
                    <h2 style={{ fontSize: '36px', marginBottom: '40px', textAlign: 'center' }}>Berita & Kegiatan</h2>

                    <div className="grid-3">
                        {loading ? (
                            <p>Loading...</p>
                        ) : news.length === 0 ? (
                            <p>Belum ada berita.</p>
                        ) : news.map((item) => (
                            <div key={item._id} style={{
                                backgroundColor: 'white',
                                borderRadius: 'var(--radius-md)',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-md)',
                                border: '1px solid var(--border-color)'
                            }}>
                                <img
                                    src={assetUrl(item.image) || '/placeholder.svg'}
                                    alt={item.title}
                                    loading="lazy"
                                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                                />
                                <div style={{ padding: '20px' }}>
                                    <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>{item.title}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
                                        {item.excerpt || (item.content || '').slice(0, 140)}
                                    </p>
                                    <Link to={`/berita/${item.slug}`} style={{ color: 'var(--accent)', fontWeight: '600', display: 'flex', alignItems: 'center' }}>
                                        Baca Selengkapnya <ChevronRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Berita;
