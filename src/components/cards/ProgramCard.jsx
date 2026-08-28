import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';
import { getCoverImage } from '../../utils/coverImages';

const ProgramCard = ({ title, desc, level, tags, meta, isPopular, badgeText, targetUrl, externalUrl }) => {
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
    if (externalUrl) {
      window.location.href = externalUrl;
    } else {
      navigate(getTargetUrl());
    }
  };

  const handleCtaClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    openModal('referral');
  };

  const coverImg = getCoverImage(null, title);

  return (
    <div className={`prog-card ${isPopular ? 'popular' : ''}`} onClick={handleCardClick} style={{ cursor: 'pointer', overflow: 'hidden' }}>
      <div className="prog-cover" style={{ position: 'relative', height: '105px', width: 'calc(100% + 32px)', marginLeft: '-16px', marginTop: '-18px', marginBottom: '12px', overflow: 'hidden' }}>
        <img src={coverImg} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} className="prog-cover-img" />
        {badgeText && (
          <span className={`prog-badge ${isPopular ? 'popular' : 'plain'}`} style={{ zIndex: 1 }}>
            {badgeText}
          </span>
        )}
      </div>
      <div className={`prog-icon ${isPopular ? 'gold-icon' : 'blue-icon'}`} style={{ marginTop: '-30px', zIndex: 2, border: '2.5px solid #fff', position: 'relative' }}>
        {isPopular ? (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="6" stroke="#d97706" fill="#fef3c7" />
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" stroke="#d97706" fill="#fde68a" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="6" stroke="#2563eb" fill="#eff6ff" />
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" stroke="#2563eb" fill="#bfdbfe" />
          </svg>
        )}
      </div>
      <div className="prog-level-pill" style={{ marginTop: '6px' }}>{level}</div>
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
