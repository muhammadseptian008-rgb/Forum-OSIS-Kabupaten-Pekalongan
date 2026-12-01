import React, { useState, useEffect } from 'react';
import api, { assetUrl } from '../api/api';
import { Image as ImageIcon, Video } from 'lucide-react';

const Media = () => {
    const [media, setMedia] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/media').then(res => {
            setMedia(res.data);
            setLoading(false);
        }).catch(err => {
            console.error('Error fetching media:', err);
            setLoading(false);
        });
    }, []);

    const getSource = (url) => {
        if (!url) return '';
        return assetUrl(url);
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '80vh' }}>
            <section className="section-bg-white">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h1 style={{ fontSize: '36px', marginBottom: '15px' }}>Galeri Dokumentasi</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Kumpulan foto dan video kegiatan Forum OSIS Kabupaten Pekalongan.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
                        {loading ? (
                            <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>Loading documentation...</p>
                        ) : media.length === 0 ? (
                            <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>Belum ada media dokumentasi.</p>
                        ) : media.map((item) => (
                            <div key={item._id} style={{
                                borderRadius: 'var(--radius-md)',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-md)',
                                backgroundColor: '#000',
                                position: 'relative',
                                aspectRatio: '4/3'
                            }}>
                                {item.type === 'video' ? (
                                    <video
                                        src={getSource(item.url)}
                                        controls
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <img
                                        src={getSource(item.url) || '/placeholder.svg'}
                                        alt={item.title || 'Dokumentasi'}
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                )}
                                <div style={{
                                    position: 'absolute',
                                    top: '15px',
                                    left: '15px',
                                    backgroundColor: 'rgba(255,255,255,0.9)',
                                    padding: '8px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {item.type === 'video' ? <Video size={16} color="var(--accent)" /> : <ImageIcon size={16} color="var(--accent)" />}
                                </div>
                                <div style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    padding: '20px 15px',
                                    background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                                    color: 'white'
                                }}>
                                    <h4 style={{ fontSize: '16px', fontWeight: '600' }}>{item.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Media;
