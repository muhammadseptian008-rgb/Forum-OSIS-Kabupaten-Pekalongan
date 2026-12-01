import React, { useState, useEffect } from 'react';
import api, { assetUrl } from '../../api/api';

const MembersGrid = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const res = await api.get('/members');
                setMembers(res.data); // Show all members
            } catch (err) {
                console.error('Error fetching members:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchMembers();
    }, []);

    if (loading) return null;
    if (members.length === 0) return null;

    return (
        <section className="section-bg-white">
            <div className="container">
                <div style={{ marginBottom: '40px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>Pengurus FOKAP</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Mengenal lebih dekat wajah-wajah di balik kegiatan sekolah.</p>
                </div>

                <div className="grid-4">
                    {members.map((m) => (
                        <div key={m._id} style={{ textAlign: 'center' }}>
                            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '20px' }}>
                                <img
                                    src={assetUrl(m.image || m.photo) || '/placeholder.svg'}
                                    alt={m.name}
                                    loading="lazy"
                                    style={{
                                        width: '160px',
                                        height: '160px',
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        border: '6px solid var(--bg-primary)',
                                        boxShadow: 'var(--shadow-md)'
                                    }}
                                />
                            </div>
                            <h4 style={{ fontSize: '18px', color: 'var(--dark-blue)', marginBottom: '5px', fontWeight: '700' }}>{m.name}</h4>
                            <p style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase' }}>{m.position}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MembersGrid;
