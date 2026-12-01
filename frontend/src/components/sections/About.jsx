import React from 'react';
import { ArrowRight, Target, Shield, Users } from 'lucide-react';
import useSettings from '../../hooks/useSettings';

const About = () => {
    const settings = useSettings();

    return (
        <section className="section-bg-white" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="container">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center', maxWidth: '800px' }}>
                        <div style={{
                            display: 'inline-block',
                            padding: '6px 16px',
                            backgroundColor: 'rgba(74, 144, 226, 0.1)',
                            borderRadius: '30px',
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'var(--accent)',
                            marginBottom: '15px'
                        }}>
                            TENTANG KAMI
                        </div>
                        <h2 style={{ fontSize: '36px', color: 'var(--dark-blue)', marginBottom: '25px', fontWeight: '800', lineHeight: '1.2' }}>
                            Mengenal {settings.siteName}
                        </h2>
                        <p style={{
                            fontSize: '18px',
                            color: 'var(--text-secondary)',
                            lineHeight: '1.7',
                            marginBottom: '30px'
                        }}>
                            {settings.aboutText}
                        </p>
                    </div>

                    <div className="grid-3" style={{ width: '100%', marginTop: '20px' }}>
                        <div style={{
                            padding: '40px 30px',
                            backgroundColor: 'white',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            border: '1px solid var(--border-color)',
                            textAlign: 'center',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'default'
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)'; }}>
                            <div style={{
                                width: '70px',
                                height: '70px',
                                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px auto',
                                color: 'var(--accent)'
                            }}>
                                <Target size={32} />
                            </div>
                            <h3 style={{ fontSize: '20px', color: 'var(--dark-blue)', marginBottom: '15px', fontWeight: '700' }}>Visi Bersama</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>
                                Menyatukan langkah untuk menciptakan generasi muda Kabupaten Pekalongan yang aktif, kritis, dan berdaya saing.
                            </p>
                        </div>

                        <div style={{
                            padding: '40px 30px',
                            backgroundColor: 'white',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            border: '1px solid var(--border-color)',
                            textAlign: 'center',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'default'
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)'; }}>
                            <div style={{
                                width: '70px',
                                height: '70px',
                                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px auto',
                                color: 'var(--accent)'
                            }}>
                                <Users size={32} />
                            </div>
                            <h3 style={{ fontSize: '20px', color: 'var(--dark-blue)', marginBottom: '15px', fontWeight: '700' }}>Kolaborasi</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>
                                Membangun jaringan dan relasi kuat antar sekolah untuk berbagi program kerja inspiratif.
                            </p>
                        </div>

                        <div style={{
                            padding: '40px 30px',
                            backgroundColor: 'white',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            border: '1px solid var(--border-color)',
                            textAlign: 'center',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'default'
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)'; }}>
                            <div style={{
                                width: '70px',
                                height: '70px',
                                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px auto',
                                color: 'var(--accent)'
                            }}>
                                <Shield size={32} />
                            </div>
                            <h3 style={{ fontSize: '20px', color: 'var(--dark-blue)', marginBottom: '15px', fontWeight: '700' }}>Pembinaan Karakter</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>
                                Melatih kemampuan kepemimpinan (leadership), public speaking, dan pemecahan masalah (problem solving).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
