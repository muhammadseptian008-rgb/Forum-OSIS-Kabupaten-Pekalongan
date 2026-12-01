import React from 'react';
import { Link } from 'react-router-dom';
import useSettings from '../../hooks/useSettings';

const Hero = () => {
    const settings = useSettings();

    return (
        <section className="hero" style={{ backgroundColor: 'var(--bg-primary)', overflow: 'hidden' }}>
            <div className="container">
                <div className="hero-content">
                    <div style={{ zIndex: 2 }}>
                        <div style={{
                            display: 'inline-block',
                            padding: '8px 20px',
                            backgroundColor: 'white',
                            borderRadius: '30px',
                            fontSize: '13px',
                            fontWeight: '700',
                            color: 'var(--accent)',
                            marginBottom: '20px',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                        }}>
                            {settings.siteName.toUpperCase()}
                        </div>
                        <h1 style={{ fontSize: 'clamp(38px, 6vw, 58px)', color: 'var(--dark-blue)', marginBottom: '20px', fontWeight: '800', lineHeight: '1.15' }}>
                            {settings.heroTitle}
                        </h1>
                        <p style={{
                            fontSize: '18px',
                            color: 'var(--text-secondary)',
                            maxWidth: '500px',
                            marginBottom: '40px',
                            lineHeight: '1.6'
                        }}>
                            {settings.heroSubtitle}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                            <Link to="/program" style={{
                                backgroundColor: 'var(--accent)',
                                color: 'white',
                                padding: '16px 32px',
                                borderRadius: 'var(--radius-md)',
                                fontWeight: '700',
                                fontSize: '15px',
                                boxShadow: '0 8px 20px rgba(74, 144, 226, 0.3)'
                            }}>
                                Jelajahi Program
                            </Link>
                            <Link to="/kontak" style={{
                                backgroundColor: 'transparent',
                                color: 'var(--accent)',
                                border: '2px solid var(--accent)',
                                padding: '16px 32px',
                                borderRadius: 'var(--radius-md)',
                                fontWeight: '700',
                                fontSize: '15px'
                            }}>
                                Hubungi Kami
                            </Link>
                        </div>
                    </div>

                    <div className="hero-image-container" style={{ position: 'relative' }}>
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '450px',
                            height: '450px',
                            backgroundColor: 'rgba(255,255,255,0.5)',
                            borderRadius: '50%',
                            filter: 'blur(50px)',
                            zIndex: 0
                        }}></div>
                        <img
                            src="/logo-fosis.png"
                            alt="Logo Forum OSIS Kabupaten Pekalongan"
                            style={{
                                width: '100%',
                                maxWidth: '400px',
                                position: 'relative',
                                zIndex: 1,
                                filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.1))'
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
