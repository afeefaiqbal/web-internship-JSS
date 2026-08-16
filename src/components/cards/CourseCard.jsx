import React from 'react';
import { useModal } from '../../context/ModalContext';

const CourseCard = ({ title, topics, meta, badges }) => {
  const { openModal } = useModal();

  const handleClick = () => {
    openModal('referral');
  };

  return (
    <div className="course-card" onClick={handleClick}>
      <div className="course-top">
        <div className="course-play">▶</div>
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
