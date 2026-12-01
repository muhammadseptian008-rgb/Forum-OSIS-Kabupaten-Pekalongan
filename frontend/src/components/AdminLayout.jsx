import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Newspaper,
    Users,
    Target,
    Image as ImageIcon,
    Settings,
    LogOut,
    Bell,
    Search,
    User,
    Menu,
    X,
    MessageSquare
} from 'lucide-react';

const AdminLayout = ({ children, title }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/admin/login');
    };

    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Berita', path: '/admin/berita', icon: Newspaper },
        { name: 'Anggota', path: '/admin/anggota', icon: Users },
        { name: 'Program', path: '/admin/program', icon: Target },
        { name: 'Media', path: '/admin/media', icon: ImageIcon },
        { name: 'Pesan', path: '/admin/pesan', icon: MessageSquare },
        { name: 'Pengaturan', path: '/admin/pengaturan', icon: Settings },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7fa', position: 'relative' }}>
            {/* Sidebar Overlay for Mobile */}
            {isSidebarOpen && (
                <div
                    onClick={() => setIsSidebarOpen(false)}
                    style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1100 }}
                />
            )}

            {/* Sidebar */}
            <div style={{
                width: '260px',
                backgroundColor: '#1E3A5F',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                position: window.innerWidth <= 768 ? 'fixed' : 'relative',
                left: window.innerWidth <= 768 ? (isSidebarOpen ? 0 : '-260px') : 0,
                top: 0,
                bottom: 0,
                zIndex: 1200,
                transition: 'left 0.3s ease'
            }}>
                <div style={{ padding: '30px', fontSize: '20px', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    FOKAP ADMIN
                    {window.innerWidth <= 768 && <button onClick={() => setIsSidebarOpen(false)} style={{ background: 'none', color: 'white' }}><X size={20} /></button>}
                </div>

                <div style={{ flex: 1, padding: '20px 0' }}>
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '12px 30px',
                                    color: isActive ? 'white' : 'rgba(255,255,255,0.6)',
                                    backgroundColor: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                                    textDecoration: 'none',
                                    fontSize: '15px',
                                    fontWeight: isActive ? '600' : '400',
                                    borderLeft: isActive ? '4px solid var(--accent)' : '4px solid transparent'
                                }}
                            >
                                <Icon size={18} style={{ marginRight: '12px' }} />
                                {item.name}
                            </Link>
                        );
                    })}
                </div>

                <div style={{ padding: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            width: '100%',
                            background: 'none',
                            color: 'rgba(255,255,255,0.6)',
                            padding: '10px',
                            fontSize: '15px'
                        }}
                    >
                        <LogOut size={18} style={{ marginRight: '12px' }} />
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Header */}
                <header style={{
                    height: '70px',
                    backgroundColor: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: window.innerWidth <= 768 ? '0 15px' : '0 30px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 1000
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        {window.innerWidth <= 768 && (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                style={{ background: 'none', color: '#1E3A5F' }}
                            >
                                <Menu size={24} />
                            </button>
                        )}
                        <h2 style={{ fontSize: window.innerWidth <= 768 ? '16px' : '18px', fontWeight: '600' }}>{title}</h2>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <div style={{ position: 'relative', display: window.innerWidth <= 1024 ? 'none' : 'block' }}>
                            <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
                            <input
                                type="text"
                                placeholder="Search..."
                                style={{ padding: '8px 10px 8px 35px', borderRadius: '20px', border: '1px solid #eee', outline: 'none', fontSize: '14px' }}
                            />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={16} style={{ color: '#666' }} />
                            </div>
                            {window.innerWidth > 768 && <span style={{ fontSize: '13px', fontWeight: '500' }}>Admin FOKAP</span>}
                        </div>
                    </div>
                </header>

                {/* Page Body */}
                <div style={{ padding: '30px', overflowY: 'auto' }}>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
