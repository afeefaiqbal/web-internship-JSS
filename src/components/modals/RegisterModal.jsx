import React, { useState } from 'react';
import { useModal } from '../../context/ModalContext';

const RegisterModal = () => {
  const { activeModal, closeModal, openModal, selectedPlan, showToast } = useModal();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [howHeard, setHowHeard] = useState('');

  const [pwdVisible, setPwdVisible] = useState(false);
  const [confirmPwdVisible, setConfirmPwdVisible] = useState(false);

  if (activeModal !== 'register') return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password || !confirmPassword || !email || !confirmEmail) {
      showToast('Please fill in all required fields.');
      return;
    }
    if (password !== confirmPassword) {
      showToast('Passwords do not match.');
      return;
    }
    if (email !== confirmEmail) {
      showToast('Email addresses do not match.');
      return;
    }
    showToast('Account created successfully!');
    closeModal();
  };

  const eyeNoLine = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  const eyeWithLine = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target.classList.contains('modal-overlay')) closeModal();
      }}
    >
      <div className="register-modal">
        <button className="modal-close" onClick={closeModal} aria-label="Close">
          ✕
        </button>
        <span className="auth-eyebrow">Create Account</span>
        <h2>Complete Registration</h2>
        <p className="auth-sub">Set up your account details to get started with JobSkillShare training.</p>

        <div className="plan-info-row">
          <span className="plan-badge-text">Selected Plan: {selectedPlan.name} {selectedPlan.price ? `(${selectedPlan.price})` : ''}</span>
          <button
            type="button"
            className="change-plan-link"
            onClick={() => openModal('join')}
          >
            Change Plan
          </button>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="regUsername">
              Username <span className="required-star">*</span>
            </label>
            <input
              type="text"
              id="regUsername"
              className="auth-input"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="register-row">
            <div className="auth-field">
              <label htmlFor="regPassword">
                Password <span className="required-star">*</span>
              </label>
              <div className="auth-input-wrap">
                <input
                  type={pwdVisible ? 'text' : 'password'}
                  id="regPassword"
                  className="auth-input has-toggle"
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="pwd-toggle"
                  onClick={() => setPwdVisible(!pwdVisible)}
                >
                  {pwdVisible ? eyeNoLine : eyeWithLine}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="regConfirmPassword">
                Confirm Password <span className="required-star">*</span>
              </label>
              <div className="auth-input-wrap">
                <input
                  type={confirmPwdVisible ? 'text' : 'password'}
                  id="regConfirmPassword"
                  className="auth-input has-toggle"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="pwd-toggle"
                  onClick={() => setConfirmPwdVisible(!confirmPwdVisible)}
                >
                  {confirmPwdVisible ? eyeNoLine : eyeWithLine}
                </button>
              </div>
            </div>
          </div>

          <div className="register-row">
            <div className="auth-field">
              <label htmlFor="regEmail">
                Email Address <span className="required-star">*</span>
              </label>
              <input
                type="email"
                id="regEmail"
                className="auth-input"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="regConfirmEmail">
                Confirm Email <span className="required-star">*</span>
              </label>
              <input
                type="email"
                id="regConfirmEmail"
                className="auth-input"
                placeholder="Re-enter email"
                value={confirmEmail}
                onChange={(e) => setConfirmEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="register-row">
            <div className="auth-field">
              <label htmlFor="regFirstName">First Name</label>
              <input
                type="text"
                id="regFirstName"
                className="auth-input"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="regLastName">Last Name</label>
              <input
                type="text"
                id="regLastName"
                className="auth-input"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="regHowHeard">How did you hear about us?</label>
            <select
              id="regHowHeard"
              className="auth-select"
              value={howHeard}
              onChange={(e) => setHowHeard(e.target.value)}
            >
              <option value="">Select an option...</option>
              <option value="youtube">YouTube</option>
              <option value="google">Google Search</option>
              <option value="friend">Friend / Colleague</option>
              <option value="social">Social Media</option>
              <option value="other">Other</option>
            </select>
          </div>

          <button type="submit" className="btn btn-blue auth-submit">
            Create Account & Continue
          </button>
        </form>

        <div className="auth-helper">
          Already have an account?{' '}
          <button type="button" onClick={() => openModal('login')}>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
