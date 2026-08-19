import React from 'react';
import { useModal } from '../../context/ModalContext';
import { getCoverImage } from '../../utils/coverImages';

const CourseCard = ({ title, topics, meta, badges, thumb }) => {
  const { openModal } = useModal();

  const handleClick = () => {
    openModal('referral');
  };

  const coverImg = getCoverImage(thumb, title);

  return (
    <div className="course-card" onClick={handleClick} style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div className="course-cover" style={{ position: 'relative', height: '130px', width: 'calc(100% + 40px)', marginLeft: '-20px', marginTop: '-20px', marginBottom: '14px', overflow: 'hidden' }}>
        <img src={coverImg} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }} className="course-cover-img" />
        <div className="course-cover-overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px', zIndex: 1 }}>
          <div className="course-top" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
            <div className="course-play" style={{ background: 'rgba(37, 99, 235, 0.95)', backdropFilter: 'blur(4px)', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>▶</div>
            <div className="course-badges">
              {badges?.map((b, idx) => (
                <span
                  key={idx}
                  className={b.type === 'free' ? 'badge-free' : 'badge-new'}
                >
                  {b.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <h4>{title}</h4>
      <ul className="course-list">
        {topics.map((t, idx) => (
          <li key={idx}>{t}</li>
        ))}
      </ul>
      <div className="course-meta">{meta}</div>
      <button
        className="btn btn-blue course-watch-btn"
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
      >
        Watch Free Course <span>→</span>
      </button>
    </div>
  );
};

export default CourseCard;
