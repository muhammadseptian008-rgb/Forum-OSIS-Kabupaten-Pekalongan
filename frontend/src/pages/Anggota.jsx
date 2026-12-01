import React from 'react';
import MembersGrid from '../components/sections/MembersGrid';

const Anggota = () => {
    return (
        <div style={{ paddingTop: '150px', minHeight: '60vh' }}>
            <div className="container">
                <h1>Struktur Organisasi FOKAP</h1>
                <p style={{ marginTop: '20px', color: 'var(--text-secondary)' }}>
                    Daftar lengkap pengurus Forum OSIS Kabupaten Pekalongan periode 2026/2027.
                </p>
                <MembersGrid />
            </div>
        </div>
    );
};

export default Anggota;
