import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Beranda', path: '/' },
        { name: 'Berita', path: '/berita' },
        { name: 'Program', path: '/program' },
        { name: 'Anggota', path: '/anggota' },
        { name: 'Media', path: '/media' },
        { name: 'Kontak', path: '/kontak' },
    ];

    // Hide navbar on admin pages
    if (location.pathname.startsWith('/admin') || location.pathname === '/login/admin') {
        const isAdminLoggedIn = !!localStorage.getItem('token');
        if (location.pathname === '/login/admin' && isAdminLoggedIn) {
            // maybe redirect if already logged? Not necessary for now.
        }
        if (location.pathname === '/login/admin') return null; // We still want navbar on login page? User didn't specify. 
        // Usually login pages have a simple header or none.
        return null;
    }

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: 0 }}>
                <Link to="/" className="nav-logo-text" style={{ flexShrink: 1, overflow: 'hidden' }}>
                    <img
                        src="/logo-fosis.png"
                        alt="Logo FOSIS"
                        className="nav-logo-img"
                    />
                    <span className="nav-brand-text">
                        FORUM OSIS KAB. PEKALONGAN
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-links-container">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center' }}>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                        {isMobileMenuOpen ? <X size={24} color="var(--dark-blue)" /> : <Menu size={24} color="var(--dark-blue)" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: '#ffffff',
                    zIndex: 10000,
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '20px 25px',
                    overflowY: 'auto'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid #eee' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img src="/logo-fosis.png" alt="Logo" style={{ width: '40px', height: '40px' }} />
                            <span style={{ fontWeight: '800', fontSize: '16px', color: 'var(--dark-blue)', letterSpacing: '-0.5px' }}>FOSIS KAB. PEKALONGAN</span>
                        </div>
                        <button onClick={() => setIsMobileMenuOpen(false)} style={{ background: '#f5f5f5', border: 'none', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <X size={24} color="var(--dark-blue)" />
                        </button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                style={{
                                    fontSize: '22px',
                                    fontWeight: '700',
                                    color: location.pathname === link.path ? 'var(--accent)' : 'var(--dark-blue)',
                                    padding: '15px 0',
                                    display: 'block',
                                    borderBottom: '1px solid #f0f0f0'
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
