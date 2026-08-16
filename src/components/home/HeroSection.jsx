import React from 'react';
import { useModal } from '../../context/ModalContext';

const HeroSection = () => {
  const { openModal } = useModal();

  const handleScrollTo = (id) => {
    const targetId = id.startsWith('#') ? id.substring(1) : id;
    const el = document.getElementById(targetId) || document.querySelector(id);
    if (el) {
      const yOffset = -100;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-grid">
        <div className="hero-text">
          <span className="eyebrow eyebrow-blue">Practical Technology Training</span>
          <h1>
            Build job-ready IT skills with <span className="accent">guided courses</span>, labs, and certificates
          </h1>
          <p>
            Follow structured Certificate Programs, take focused IT Courses, practice in guided labs, and get lesson-grounded support as you move from fundamentals to real workplace skills.
          </p>

          <div className="hero-checks">
            <div className="hero-check">
              <span className="tick">✓</span>Start with free access
            </div>
            <div className="hero-check">
              <span className="tick">✓</span>Learn in a clear sequence
            </div>
            <div className="hero-check">
              <span className="tick">✓</span>Practice job-ready skills
            </div>
          </div>

          <div className="hero-btns">
            <button className="btn btn-blue" id="continueLearningBtn" onClick={() => openModal('referral')}>
              Continue Learning
            </button>
            <button
              className="btn btn-outline-blue"
              id="browseProgramsBtn"
              onClick={() => handleScrollTo('#programs')}
            >
              Browse Programs
            </button>
            <button
              className="btn btn-outline-blue"
              id="practiceLabsBtn"
              onClick={() => openModal('referral')}
            >
              Practice Labs
            </button>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="num">60K+</div>
              <div className="label">Global learners</div>
            </div>
            <div className="hero-stat">
              <div className="num">60+</div>
              <div className="label">Countries</div>
            </div>
            <div className="hero-stat">
              <div className="num">4.8 <span style={{ color: 'var(--orange)' }}>★</span></div>
              <div className="label">Learner rating</div>
            </div>
          </div>
        </div>

        {/* Hero Visual Orbit */}
        <div className="hero-visual">
          <div className="orbit-ring"></div>
          <div
            className="hub-center"
            id="hubCenter"
            onClick={() => openModal('referral')}
          >
            <div className="jss">JSS</div>
            <div className="sub">LEARNING HUB</div>
          </div>

          <div className="orbit-rotator">
            <div
              className="orbit-node-wrap"
              style={{ transform: 'rotate(-90deg) translate(168px) rotate(90deg)' }}
            >
              <div
                className="orbit-node node-programs"
                onClick={() => handleScrollTo('#programs')}
              >
                <span className="ic">▤</span>Programs
              </div>
            </div>

            <div
              className="orbit-node-wrap"
              style={{ transform: 'rotate(45deg) translate(168px) rotate(-45deg)' }}
            >
              <div
                className="orbit-node node-courses"
                onClick={() => handleScrollTo('#courses')}
              >
                <span className="ic">▢</span>Courses
              </div>
            </div>

            <div
              className="orbit-node-wrap"
              style={{ transform: 'rotate(10deg) translate(168px) rotate(-10deg)' }}
            >
              <div
                className="orbit-node node-ai"
                id="aiHelpNode"
                onClick={() => openModal('referral')}
              >
                <span className="ic">✦</span>AI Help
              </div>
            </div>

            <div
              className="orbit-node-wrap"
              style={{ transform: 'rotate(170deg) translate(168px) rotate(-170deg)' }}
            >
              <div
                className="orbit-node node-labs"
                id="labsNode"
                onClick={() => openModal('referral')}
              >
                <span className="ic">⚗</span>Labs
              </div>
            </div>
          </div>

          <div className="path-card">
            <div className="tag">ONE CONNECTED PATH</div>
            <div className="flow">Learn → Practice → Apply</div>
          </div>
        </div>
      </div>

      <div className="continue-card">
        <div className="continue-left">
          <div className="continue-icon">↻</div>
          <div>
            <span className="eyebrow eyebrow-blue" style={{ marginBottom: '6px', display: 'inline-block' }}>
              Continue Where You Left Off
            </span>
            <h4 className="continue-title">Networking Fundamentals for Cybersecurity</h4>
            <div className="continue-meta">Last lesson: Course Intro</div>
            <div className="continue-progress">
              <span style={{ width: '0%' }}></span>
            </div>
            <div className="continue-percent">0% complete</div>
          </div>
        </div>
        <button className="btn btn-blue" id="resumeLessonBtn" onClick={() => openModal('referral')}>
          Resume Lesson
        </button>
      </div>

      <div className="stat-bar">
        <div className="cell">
          <div className="num">11</div>
          <div className="label">Certificate Programs</div>
        </div>
        <div className="cell">
          <div className="num">34</div>
          <div className="label">Modern Courses</div>
        </div>
        <div className="cell">
          <div className="num">3,200</div>
          <div className="label">Course Lessons</div>
        </div>
        <div className="cell">
          <div className="num">
            4.8 <span className="star">★</span>
          </div>
          <div className="label">Across 403 ratings</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
