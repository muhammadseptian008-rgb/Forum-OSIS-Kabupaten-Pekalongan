import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { assetUrl } from '../api/api';

const formatDate = (value) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const DetailBerita = () => {
    const { slug } = useParams();
    const [news, setNews] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError('');

        api.get(`/news/slug/${encodeURIComponent(slug)}`)
            .then((response) => {
                if (active) setNews(response.data);
            })
            .catch((err) => {
                if (active) setError(err.response?.status === 404 ? 'Berita tidak ditemukan.' : 'Gagal memuat berita.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => { active = false; };
    }, [slug]);

    if (loading) {
        return <div style={{ paddingTop: '150px', textAlign: 'center' }}>Memuat berita...</div>;
    }

    if (error || !news) {
        return (
            <div style={{ paddingTop: '150px', paddingBottom: '100px', textAlign: 'center' }}>
                <h1 style={{ marginBottom: '15px' }}>{error || 'Berita tidak ditemukan.'}</h1>
                <Link to="/berita" style={{ color: 'var(--accent)', fontWeight: '600' }}>Kembali ke daftar berita</Link>
            </div>
        );
    }

    return (
        <article style={{ paddingTop: '120px', paddingBottom: '80px' }}>
            <div className="container" style={{ maxWidth: '820px' }}>
                <Link to="/berita" style={{ color: 'var(--accent)', fontWeight: '600', fontSize: '14px' }}>&larr; Kembali ke Berita</Link>

                <div style={{ marginTop: '25px', marginBottom: '15px', display: 'flex', gap: '15px', flexWrap: 'wrap', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: '700', textTransform: 'uppercase' }}>{news.category}</span>
                    <span>{formatDate(news.publishedAt || news.createdAt)}</span>
                </div>

                <h1 style={{ fontSize: 'clamp(30px, 5vw, 44px)', lineHeight: '1.2', marginBottom: '25px', color: 'var(--dark-blue)' }}>
                    {news.title}
                </h1>

                {news.image && (
                    <img
                        src={assetUrl(news.image)}
                        alt={news.title}
                        style={{ width: '100%', maxHeight: '460px', objectFit: 'cover', borderRadius: 'var(--radius-lg)', marginBottom: '30px' }}
                    />
                )}

                <div style={{ fontSize: '17px', lineHeight: '1.8', whiteSpace: 'pre-wrap', color: 'var(--text-primary)' }}>
                    {news.content}
                </div>
            </div>
        </article>
    );
};

export default DetailBerita;
