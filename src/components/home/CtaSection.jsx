import React from 'react';
import { useModal } from '../../context/ModalContext';

const CtaSection = () => {
  const { openModal } = useModal();

  const handleExplore = () => {
    const el = document.querySelector('#programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="cta-wrap">
      <div className="cta-banner">
        <span className="eyebrow">Start Building Your IT Career</span>
        <h2>Choose a learning path and begin today</h2>
        <p>Learn practical technology skills through a clear, connected training experience.</p>
        <div className="cta-btns">
          <button className="btn btn-white" onClick={() => openModal('referral')}>
            Create Free Account
          </button>
          <button className="btn btn-outline-white" onClick={handleExplore}>
            Explore Programs
          </button>
        </div>
      </div>
    </div>
  );
};

export default CtaSection;
