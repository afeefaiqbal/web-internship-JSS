import React, { useState } from 'react';
import { useModal } from '../../context/ModalContext';

const ForgotPasswordModal = () => {
  const { activeModal, closeModal, openModal, showToast } = useModal();
  const [email, setEmail] = useState('');

  if (activeModal !== 'forgot') return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Enter your email or username first.');
      return;
    }
    showToast('Password reset link sent.');
    closeModal();
  };

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target.classList.contains('modal-overlay')) closeModal();
      }}
    >
      <div className="auth-modal">
        <button className="modal-close" onClick={closeModal} aria-label="Close">
          ✕
        </button>
        <span className="auth-eyebrow">Account Access</span>
        <h2>Reset Your Password</h2>
        <p className="auth-sub">
          Enter the email address associated with your JobSkillShare account to receive reset instructions.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="forgotEmail">Email Address</label>
            <input
              type="email"
              id="forgotEmail"
              className="auth-input"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
            />
          </div>

          <button type="submit" className="btn btn-blue auth-submit">
            Send Reset Instructions
          </button>
        </form>

        <div className="auth-back">
          <button type="button" onClick={() => openModal('login')}>
            ← Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordModal;
