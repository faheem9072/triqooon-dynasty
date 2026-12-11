import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DynastyProvider } from './context/DynastyContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CustomCursor } from './components/common/CustomCursor';
import { ScrollToTop } from './components/common/ScrollToTop';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { FoundersPage } from './pages/FoundersPage';
import { VisionPage } from './pages/VisionPage';
import { VenturesPage } from './pages/VenturesPage';
import { VentureDetailPage } from './pages/VentureDetailPage';
import { ApproachPage } from './pages/ApproachPage';
import { AdminPage } from './pages/AdminPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

export const App: React.FC = () => {
  return (
    <DynastyProvider>
      <BrowserRouter>
        <ScrollToTop />
        <CustomCursor />
        <div className="flex flex-col min-h-screen bg-dynasty-950 text-[#F5F5F7] selection:bg-dynasty-gold/30 selection:text-dynasty-gold-light">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/founders" element={<FoundersPage />} />
              <Route path="/vision" element={<VisionPage />} />
              <Route path="/ventures" element={<VenturesPage />} />
              <Route path="/ventures/:slug" element={<VentureDetailPage />} />
              <Route path="/approach" element={<ApproachPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </DynastyProvider>
  );
};

export default App;
