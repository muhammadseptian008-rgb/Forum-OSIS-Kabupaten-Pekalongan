import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { assetUrl } from '../api/api';

const Program = () => {
    const [programs, setPrograms] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
        fetchPrograms();
    }, []);

    return (
        <div style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '70vh' }}>
            <div className="container">
                <div style={{ marginBottom: '40px', textAlign: 'center' }}>
                    <h1 style={{ fontSize: 'clamp(30px, 5vw, 42px)', marginBottom: '10px' }}>Program Kerja FOKAP</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Inisiatif dan kegiatan strategis kami untuk kemajuan siswa.</p>
                </div>

                {loading ? (
                    <p style={{ textAlign: 'center' }}>Memuat program...</p>
                ) : programs.length === 0 ? (
                    <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Belum ada program yang dipublikasikan.</p>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                        {programs.map((prog) => (
                            <div key={prog._id} style={{
                                backgroundColor: 'white',
                                padding: '30px',
                                borderRadius: 'var(--radius-lg)',
                                boxShadow: 'var(--shadow-md)',
                                border: '1px solid var(--border-color)',
                                transition: 'transform 0.3s ease',
                                display: 'flex',
                                flexDirection: 'column'
                            }} className="program-card">
                                <div style={{ width: '100%', height: '200px', backgroundColor: '#eee', borderRadius: 'var(--radius-md)', marginBottom: '20px', overflow: 'hidden' }}>
                                    <img
                                        src={assetUrl(prog.image) || '/placeholder.svg'}
                                        alt={prog.title}
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <h2 style={{ fontSize: '24px', marginBottom: '15px', color: 'var(--dark-blue)' }}>{prog.title}</h2>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '15px', flexGrow: 1 }}>
                                    {prog.shortDesc || prog.description}
                                </p>
                                <div style={{ marginBottom: '15px', fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>
                                    {[prog.date, prog.location].filter(Boolean).join(' | ')}
                                </div>
                                <Link to={`/program/${prog.slug}`} style={{ color: 'var(--accent)', fontWeight: '600' }}>
                                    Lihat Detail
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Program;
