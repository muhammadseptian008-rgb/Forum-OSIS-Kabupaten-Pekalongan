import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { assetUrl } from '../api/api';

const statusLabel = {
    planned: 'Direncanakan',
    ongoing: 'Berjalan',
    completed: 'Selesai'
};

const DetailProgram = () => {
    const { slug } = useParams();
    const [program, setProgram] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError('');

        api.get(`/programs/slug/${encodeURIComponent(slug)}`)
            .then((response) => {
                if (active) setProgram(response.data);
            })
            .catch((err) => {
                if (active) setError(err.response?.status === 404 ? 'Program tidak ditemukan.' : 'Gagal memuat program.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => { active = false; };
    }, [slug]);

    if (loading) {
        return <div style={{ paddingTop: '150px', textAlign: 'center' }}>Memuat program...</div>;
    }

    if (error || !program) {
        return (
            <div style={{ paddingTop: '150px', paddingBottom: '100px', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '15px' }}>{error || 'Program tidak ditemukan.'}</h1>
                <Link to="/program" style={{ color: 'var(--accent)', fontWeight: '600' }}>Kembali ke daftar program</Link>
            </div>
        );
    }

    const progress = Math.min(Math.max(Number(program.progress) || 0, 0), 100);

    return (
        <article style={{ paddingTop: '120px', paddingBottom: '80px' }}>
            <div className="container" style={{ maxWidth: '860px' }}>
                <Link to="/program" style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '14px' }}>&larr; Kembali ke Program</Link>

                <h1 style={{ fontSize: 'clamp(30px, 5vw, 44px)', lineHeight: '1.2', margin: '25px 0 15px', color: 'var(--dark-blue)' }}>
                    {program.title}
                </h1>

                <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '25px' }}>
                    <span style={{ padding: '4px 12px', backgroundColor: '#eef2ff', color: 'var(--accent)', borderRadius: '20px', fontWeight: '700' }}>
                        {statusLabel[program.status] || program.status}
                    </span>
                    {program.date && <span>{program.date}</span>}
                    {program.location && <span>{program.location}</span>}
                </div>

                {program.image && (
                    <img
                        src={assetUrl(program.image)}
                        alt={program.title}
                        style={{ width: '100%', maxHeight: '460px', objectFit: 'cover', borderRadius: 'var(--radius-lg)', marginBottom: '30px' }}
                    />
                )}

                <div style={{ marginBottom: '30px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '700', marginBottom: '8px' }}>
                        <span>Progres Program</span>
                        <span>{progress}%</span>
                    </div>
                    <div style={{ width: '100%', height: '10px', backgroundColor: '#eee', borderRadius: '5px', overflow: 'hidden' }}>
                        <div style={{ width: `${progress}%`, height: '100%', backgroundColor: 'var(--accent)' }}></div>
                    </div>
                </div>

                <div style={{ fontSize: '17px', lineHeight: '1.8', whiteSpace: 'pre-wrap', color: 'var(--text-primary)' }}>
                    {program.description || program.shortDesc}
                </div>
            </div>
        </article>
    );
};

export default DetailProgram;
