import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { assetUrl } from '../../api/api';

const FeaturedPrograms = () => {
    const [programs, setPrograms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPrograms = async () => {
            try {
                const res = await api.get('/programs');
                setPrograms(res.data.slice(0, 2)); // Show 2 featured
            } catch (err) {
                console.error('Error fetching programs:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchPrograms();
    }, []);

    if (loading) return null;
    if (programs.length === 0) return null;

    return (
        <section className="section-bg-blue">
            <div className="container">
                <div style={{ marginBottom: '40px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>Program Kerja Unggulan</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Insight strategis OSIS untuk mendukung pengembangan akademik dan kreativitas selanjutnya.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {programs.map((prog) => (
                        <div key={prog._id} style={{
                            backgroundColor: 'white',
                            padding: '30px',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-md)',
                            border: '1px solid var(--border-color)',
                            transition: 'transform 0.3s ease'
                        }} className="program-card">
                            <div style={{ width: '100%', height: '200px', backgroundColor: '#eee', borderRadius: 'var(--radius-md)', marginBottom: '20px', overflow: 'hidden' }}>
                                <img
                                    src={assetUrl(prog.image) || '/placeholder.svg'}
                                    alt={prog.title}
                                    loading="lazy"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <h3 style={{ fontSize: '24px', marginBottom: '15px', color: 'var(--dark-blue)' }}>{prog.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '15px' }}>{prog.shortDesc || prog.description}</p>
                            <div style={{ marginBottom: '10px', fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>
                                {prog.date} | {prog.location}
                            </div>
                            <div style={{ width: '100%', height: '8px', backgroundColor: '#eee', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: `${prog.progress}%`, height: '100%', backgroundColor: 'var(--accent)' }}></div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '12px', fontWeight: 'bold' }}>
                                <span style={{ color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{prog.status}</span>
                                <span>{prog.progress}%</span>
                            </div>
                            <Link to={`/program/${prog.slug}`} style={{ color: 'var(--accent)', fontWeight: '600', marginTop: '15px', display: 'inline-block' }}>
                                Lihat Detail
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedPrograms;
