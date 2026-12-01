import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import useSettings from '../hooks/useSettings';

const Footer = () => {
    const location = useLocation();
    const settings = useSettings();
    const instagram = (settings.contact.instagram || '').replace(/^@/, '');

    // Hide footer on admin pages
    if (location.pathname.startsWith('/admin')) {
        return null;
    }

    return (
        <footer style={{ backgroundColor: 'var(--dark-blue)', color: 'white', padding: '60px 0 20px 0' }}>
            <div className="container">
                <div className="grid-4">
                    <div>
                        <h3 style={{ marginBottom: '20px' }}>{settings.siteName.toUpperCase()}</h3>
                        <p style={{ opacity: 0.8, fontSize: '14px' }}>
                            {settings.footer.description}
                        </p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ marginBottom: '10px' }}><Link to="/">Beranda</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/berita">Berita</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/program">Program</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/anggota">Anggota</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/media">Media</Link></li>
                            <li style={{ marginBottom: '10px' }}><Link to="/kontak">Kontak</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Kontak</h4>
                        <p style={{ fontSize: '14px', marginBottom: '10px', opacity: 0.8 }}>{settings.contact.address}</p>
                        <p style={{ fontSize: '14px', marginBottom: '10px', opacity: 0.8 }}>{settings.contact.phone}</p>
                        <p style={{ fontSize: '14px', marginBottom: '10px', opacity: 0.8 }}>{settings.contact.email}</p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Media Sosial</h4>
                        <p style={{ fontSize: '14px', marginBottom: '15px', opacity: 0.8 }}>Ikuti update kegiatan terbaru kami.</p>
                        {instagram ? (
                            <a
                                href={`https://instagram.com/${instagram}`}
                                target="_blank"
                                rel="noreferrer"
                                style={{ display: 'inline-block', backgroundColor: 'var(--accent)', color: 'white', padding: '10px 18px', borderRadius: '4px', fontWeight: '600' }}
                            >
                                @{instagram}
                            </a>
                        ) : (
                            <Link to="/kontak" style={{ color: 'white', textDecoration: 'underline' }}>Hubungi kami</Link>
                        )}
                    </div>
                </div>
                <div style={{ marginTop: '60px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', opacity: 0.6, fontSize: '12px' }}>
                    &copy; {new Date().getFullYear()} Forum OSIS Kabupaten Pekalongan. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
