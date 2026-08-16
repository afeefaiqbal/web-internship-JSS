import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';

const ProgramCard = ({ title, desc, level, tags, meta, isPopular, badgeText, targetUrl }) => {
  const navigate = useNavigate();
  const { openModal } = useModal();

  const getTargetUrl = () => {
    if (targetUrl) return targetUrl;
    if (title && title.toLowerCase().includes('cyber')) return '/program/cybersecurity';
    if (title && (title.toLowerCase().includes('systems') || title.toLowerCase().includes('network'))) return '/program/systems-engineer';
    if (title && title.toLowerCase().includes('azure')) return '/program/azure-cloud';
    return '/program/it-support';
  };

  const handleCardClick = (e) => {
    e.preventDefault();
    navigate(getTargetUrl());
  };

  const handleCtaClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    openModal('referral');
  };

  return (
    <div className={`prog-card ${isPopular ? 'popular' : ''}`} onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      {badgeText && (
        <span className={`prog-badge ${isPopular ? 'popular' : 'plain'}`}>
          {badgeText}
        </span>
      )}
      <div className={`prog-icon ${isPopular ? 'gold-icon' : 'blue-icon'}`}>
        {isPopular ? (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="6" stroke="#d97706" fill="#fef3c7" />
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" stroke="#d97706" fill="#fde68a" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="6" stroke="#2563eb" fill="#eff6ff" />
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" stroke="#2563eb" fill="#bfdbfe" />
          </svg>
        )}
      </div>
      <div className="prog-level-pill">{level}</div>
      <h3>{title}</h3>
      <p className="desc">{desc}</p>
      <div className="prog-tags">
        {tags.map((tag, idx) => (
          <span key={idx}>{tag}</span>
        ))}
      </div>
      <div className="prog-meta">{meta}</div>
      <button
        type="button"
        className="prog-link"
        onClick={handleCtaClick}
        style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', textAlign: 'left', cursor: 'pointer' }}
      >
        View Program Roadmap →
      </button>
    </div>
  );
};

export default ProgramCard;
