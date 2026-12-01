import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
    <div style={{ paddingTop: '160px', paddingBottom: '120px', textAlign: 'center', minHeight: '60vh' }}>
        <p style={{ fontSize: '72px', fontWeight: '800', color: 'var(--accent)', lineHeight: 1 }}>404</p>
        <h1 style={{ margin: '20px 0 15px', color: 'var(--dark-blue)' }}>Halaman tidak ditemukan</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.
        </p>
        <Link to="/" style={{ display: 'inline-block', backgroundColor: 'var(--accent)', color: 'white', padding: '14px 28px', borderRadius: '30px', fontWeight: '700' }}>
            Kembali ke Beranda
        </Link>
    </div>
);

export default NotFound;
