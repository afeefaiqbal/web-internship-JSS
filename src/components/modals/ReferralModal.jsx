import React from 'react';
import { useModal } from '../../context/ModalContext';

const ReferralModal = () => {
  const { activeModal, closeModal } = useModal();

  if (activeModal !== 'referral') return null;

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target.classList.contains('modal-overlay')) closeModal();
      }}
    >
      <div className="ref-modal">
        <button className="modal-close" onClick={closeModal} aria-label="Close">
          ✕
        </button>
        <span className="join-eyebrow" style={{ display: 'block', marginBottom: '8px', color: '#2f5fe0', fontWeight: 800, fontSize: '12px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
          JOBSKILLSHARE
        </span>
        <h2>You're being redirected</h2>
        <p>This preview isn't the live site — click below to continue to JobSkillShare.</p>
        <a
          href="https://www.jobskillshare.org/?ref=afeefamalik280-gmail-com#/membership"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-blue ref-modal-cta"
          onClick={closeModal}
        >
          Click here to continue →
        </a>
      </div>
    </div>
  );
};

export default ReferralModal;
