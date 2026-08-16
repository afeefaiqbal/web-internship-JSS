import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Toast from '../components/common/Toast';

import LoginModal from '../components/modals/LoginModal';
import ForgotPasswordModal from '../components/modals/ForgotPasswordModal';
import RegisterModal from '../components/modals/RegisterModal';
import JoinPricingModal from '../components/modals/JoinPricingModal';
import ReferralModal from '../components/modals/ReferralModal';
import FaqModal from '../components/modals/FaqModal';

const MainLayout = ({ children }) => {
  return (
    <div className="app-container">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <Toast />

      {/* Global Modals */}
      <LoginModal />
      <ForgotPasswordModal />
      <RegisterModal />
      <JoinPricingModal />
      <ReferralModal />
      <FaqModal />
    </div>
  );
};

export default MainLayout;
