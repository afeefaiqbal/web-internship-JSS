import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import MainLayout from './layouts/MainLayout';

import Home from './pages/Home';
import Program from './pages/Program';
import Membership from './pages/Membership';
import Membership2 from './pages/Membership2';
import Certificate from './pages/Certificate';

import './styles/global.css';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    // On back/forward navigation (POP), let the browser restore scroll position naturally
    if (navType === 'POP') {
      return;
    }

    // Forward navigation (PUSH/REPLACE): scroll to hash target or top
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

    // No hash — scroll to top for forward navigation only
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash, navType]);

  // Ensure browser scroll restoration is enabled so POP navigations work
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'auto';
    }
  }, []);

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
