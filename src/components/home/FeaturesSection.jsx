import React from 'react';
import FeatureCard from '../cards/FeatureCard';
import { useModal } from '../../context/ModalContext';

const FeaturesSection = () => {
  const { openModal } = useModal();

  const features = [
    {
      icon: '🎓',
      title: 'Course Certificates',
      desc: 'Recognize completed training and learning progress.',
      pillText: 'PREMIUM'
    },
    {
      icon: '⚗',
      title: 'Hands-On Labs',
      desc: 'Practice technical skills in guided environments.',
      pillText: 'PREMIUM'
    },
    {
      icon: '✦',
      title: 'AI Lesson Tutor',
      desc: 'Ask lesson-grounded questions in supported Units.',
      pillText: 'PREMIUM'
    },
    {
      icon: '💼',
      title: 'AI Career Tools',
      desc: 'Get guided support for career preparation.',
      pillText: 'PREMIUM'
    }
  ];

  return (
    <section className="section features-section">
      <div className="section-head">
        <div>
          <span className="eyebrow eyebrow-blue">Premium Member Features</span>
          <h2>More ways to build job-ready skills</h2>
        </div>
        <div className="desc">
          Combine structured learning with practice, completion recognition, and targeted AI support.
        </div>
      </div>

      <div className="features-grid">
        {features.map((feat, idx) => (
          <FeatureCard key={idx} {...feat} />
        ))}
      </div>

      <div className="center-btn-wrap">
        <button
          className="btn btn-blue"
          style={{ padding: '12px 24px' }}
          onClick={() => openModal('referral')}
        >
          Explore Membership Options →
        </button>
      </div>
    </section>
  );
};

export default FeaturesSection;
