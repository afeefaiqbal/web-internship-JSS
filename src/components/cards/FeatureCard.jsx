import React from 'react';

const FeatureCard = ({ icon, title, desc, pillText }) => {
  return (
    <div className="feature-card">
      <div className="feature-top">
        <div className="feature-icon">{icon}</div>
        {pillText && <span className="premium-pill">{pillText}</span>}
      </div>
      <h4>{title}</h4>
      <p>{desc}</p>
    </div>
  );
};

export default FeatureCard;
