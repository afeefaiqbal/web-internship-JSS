import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import MainLayout from './layouts/MainLayout';

import Home from './pages/Home';
import Program from './pages/Program';
import Membership from './pages/Membership';
import Membership2 from './pages/Membership2';
import Certificate from './pages/Certificate';

import './styles/global.css';

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.startsWith('#') ? hash.substring(1) : hash;
      let count = 0;
      const interval = setInterval(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          clearInterval(interval);
        }
        count++;
        if (count > 15) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    
    // Override browser scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Force top scroll repeatedly on load to combat lazy rendering and browser scroll restoration
    let count = 0;
    const interval = setInterval(() => {
      if (!hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
      count++;
      if (count > 15) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, [pathname, hash, key]);
  return null;
}

function App() {
  return (
    <ModalProvider>
      <Router>
        <ScrollToTop />
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/program" element={<Program />} />
            <Route path="/program/:programId" element={<Program />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/membership2" element={<Membership2 />} />
            <Route path="/certificate" element={<Certificate />} />
          </Routes>
        </MainLayout>
      </Router>
    </ModalProvider>
  );
}

export default App;
