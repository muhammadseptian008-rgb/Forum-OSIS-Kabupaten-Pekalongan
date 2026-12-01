import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Berita from './pages/Berita';
import DetailBerita from './pages/DetailBerita';
import Anggota from './pages/Anggota';
import Program from './pages/Program';
import DetailProgram from './pages/DetailProgram';
import Media from './pages/Media';
import Kontak from './pages/Kontak';

// Admin Pages
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminNews from './pages/admin/News';
import AdminMembers from './pages/admin/Members';
import AdminPrograms from './pages/admin/Programs';
import AdminMedia from './pages/admin/Media';
import AdminSettings from './pages/admin/Settings';
import AdminMessages from './pages/admin/Messages';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <div className="app">
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/berita" element={<Berita />} />
                        <Route path="/berita/:slug" element={<DetailBerita />} />
                        <Route path="/anggota" element={<Anggota />} />
                        <Route path="/program" element={<Program />} />
                        <Route path="/program/:slug" element={<DetailProgram />} />
                        <Route path="/media" element={<Media />} />
                        <Route path="/kontak" element={<Kontak />} />

                        {/* Admin Routes */}
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
                        <Route path="/admin/berita" element={<ProtectedRoute><AdminNews /></ProtectedRoute>} />
                        <Route path="/admin/anggota" element={<ProtectedRoute><AdminMembers /></ProtectedRoute>} />
                        <Route path="/admin/program" element={<ProtectedRoute><AdminPrograms /></ProtectedRoute>} />
                        <Route path="/admin/media" element={<ProtectedRoute><AdminMedia /></ProtectedRoute>} />
                        <Route path="/admin/pengaturan" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
                        <Route path="/admin/pesan" element={<ProtectedRoute><AdminMessages /></ProtectedRoute>} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
