import React from 'react';
import { useModal } from '../../context/ModalContext';

const FaqModal = () => {
  const { activeModal, closeModal, activeFaq } = useModal();

  if (activeModal !== 'faq') return null;

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target.classList.contains('modal-overlay')) closeModal();
      }}
    >
      <div className="faq-modal-box">
        <button className="modal-close" onClick={closeModal} aria-label="Close">
          ✕
        </button>
        <h3>{activeFaq.title}</h3>
        <p>{activeFaq.body}</p>
      </div>
    </div>
  );
};

export default FaqModal;
