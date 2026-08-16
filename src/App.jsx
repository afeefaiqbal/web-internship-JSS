import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import MainLayout from './layouts/MainLayout';

import Home from './pages/Home';
import Program from './pages/Program';
import Membership from './pages/Membership';
import Membership2 from './pages/Membership2';
import Certificate from './pages/Certificate';

import './styles/global.css';

function App() {
  return (
    <ModalProvider>
      <Router>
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
