import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import api, { assetUrl } from '../../api/api';

const LatestNews = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await api.get('/news');
                setNews(res.data.slice(0, 3)); // Only show latest 3
            } catch (err) {
                console.error('Error fetching news:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchNews();
    }, []);

    return (
        <section className="section-bg-white">
            <div className="container">
                <div style={{ marginBottom: '40px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '32px', position: 'relative', display: 'inline-block', paddingBottom: '10px' }}>
                        Berita & Artikel Terbaru
                        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '60px', height: '4px', backgroundColor: 'var(--accent)' }}></div>
                    </h2>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
                        <p>Memuat berita terbaru...</p>
                    </div>
                ) : news.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'white', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-color)' }}>
                        <div style={{ fontSize: '48px', marginBottom: '15px' }}>📰</div>
                        <h3 style={{ fontSize: '20px', marginBottom: '10px', color: 'var(--text-primary)' }}>Belum Ada Berita Terbaru</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Berita dan artikel terbaru mengenai kegiatan Forum OSIS akan segera hadir di sini.</p>
                    </div>
                ) : (
                    <div className="grid-3">
                        {news.map((item) => (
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
                                    style={{ width: '100%', height: '220px', objectFit: 'cover' }}
                                />
                                <div style={{ padding: '25px' }}>
                                    <div style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 'bold', marginBottom: '10px', textTransform: 'uppercase' }}>{item.category}</div>
                                    <h3 style={{ fontSize: '20px', marginBottom: '12px', minHeight: '56px', lineHeight: '1.4' }}>{item.title}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                        {item.excerpt || (item.content || '').slice(0, 140)}
                                    </p>
                                    <Link to={`/berita/${item.slug}`} style={{ color: 'var(--accent)', fontWeight: '600', display: 'flex', alignItems: 'center', fontSize: '14px' }}>
                                        Baca Selengkapnya <ChevronRight size={16} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
};

export default LatestNews;
