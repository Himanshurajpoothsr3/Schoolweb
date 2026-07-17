import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdmissionModal from './components/AdmissionModal';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function AppContent() {
  const location = useLocation();
  
  // Hide Navbar & Footer on admin workspace screens to give full layout focus
  const isAdminScreen = location.pathname.startsWith('/admin');

  return (
    <div className="app-main-flow">
      {!isAdminScreen && <Navbar />}
      <main className="main-content-area">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isAdminScreen && <Footer />}
      {!isAdminScreen && <AdmissionModal />}
      
      <style>{`
        .app-main-flow {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .main-content-area {
          flex-grow: 1;
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </SettingsProvider>
  );
}
