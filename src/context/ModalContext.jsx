import React, { createContext, useContext, useState, useEffect } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [activeModal, setActiveModal] = useState(null); // 'login', 'forgot', 'register', 'join', 'referral', 'faq'
  const [selectedPlan, setSelectedPlan] = useState({ name: '', price: '' });
  const [activeFaq, setActiveFaq] = useState({ title: '', body: '' });
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (message) => {
    setToastMessage(message);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  };

  const openModal = (modalName) => {
    setActiveModal(modalName);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = '';
  };

  const openRegisterModal = (planName = 'Free Access', planPrice = '$0.00') => {
    setSelectedPlan({ name: planName, price: planPrice });
    openModal('register');
  };

  const openFaqModal = (title, body) => {
    setActiveFaq({ title, body });
    openModal('faq');
  };

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeModal) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  return (
    <ModalContext.Provider
      value={{
        activeModal,
        openModal,
        closeModal,
        selectedPlan,
        openRegisterModal,
        activeFaq,
        openFaqModal,
        showToast,
        toastMessage,
        toastVisible
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);
