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

        <div className="hero-visual-container">
          <div className="hero-visual">
            <div className="orbit-ring orbit-ring-inner"></div>
            <div className="orbit-ring orbit-ring-mid"></div>
            <div className="orbit-ring orbit-ring-outer"></div>
            
            <div className="deco-dot dot-1"></div>
            <div className="deco-dot dot-2"></div>
            <div className="deco-dot dot-3"></div>
            <div className="deco-dot dot-4"></div>
            <div className="deco-dot dot-5"></div>
            <div className="deco-dot dot-6"></div>

            <div
              className="hub-center"
              id="hubCenter"
              onClick={() => openModal('referral')}
            >
              <div className="jss">JSS</div>
            </div>

            <div className="orbit-rotator">
              {/* Programs - Top Left (-135deg) */}
              <div
                className="orbit-node-wrap"
                style={{ transform: 'rotate(-135deg) translate(168px) rotate(135deg)' }}
              >
                <div
                  className="orbit-node node-programs"
                  onClick={() => handleScrollTo('#programs')}
                >
                  <span className="ic">
                    <svg viewBox="0 0 24 24" className="orbit-icon" fill="currentColor">
                      <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                    </svg>
                  </span>
                  Programs
                </div>
              </div>

              {/* Courses - Top Right (-45deg) */}
              <div
                className="orbit-node-wrap"
                style={{ transform: 'rotate(-45deg) translate(168px) rotate(45deg)' }}
              >
                <div
                  className="orbit-node node-courses"
                  onClick={() => handleScrollTo('#courses')}
                >
                  <span className="ic">
                    <svg viewBox="0 0 24 24" className="orbit-icon" fill="currentColor">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </span>
                  Courses
                </div>
              </div>

              {/* Labs - Bottom Right (45deg) */}
              <div
                className="orbit-node-wrap"
                style={{ transform: 'rotate(45deg) translate(168px) rotate(-45deg)' }}
              >
                <div
                  className="orbit-node node-labs"
                  id="labsNode"
                  onClick={() => openModal('referral')}
                >
                  <span className="ic">
                    <svg viewBox="0 0 24 24" className="orbit-icon" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 2v7.31L4.75 19.3a2 2 0 0 0 1.75 2.7h11a2 2 0 0 0 1.75-2.7L14 9.31V2ZM8.5 2h7M6 18h12"/>
                    </svg>
                  </span>
                  Labs
                </div>
              </div>

              {/* AI Help - Bottom Left (135deg) */}
              <div
                className="orbit-node-wrap"
                style={{ transform: 'rotate(135deg) translate(168px) rotate(-135deg)' }}
              >
                <div
                  className="orbit-node node-ai"
                  id="aiHelpNode"
                  onClick={() => openModal('referral')}
                >
                  <span className="ic">
                    <svg viewBox="0 0 24 24" className="orbit-icon" fill="currentColor">
                      <path d="M9 4.5L11 9l4.5 2L11 13l-2 4.5L7 13l-4.5-2L7 9zm10 10.5l1 2.25L22.25 18L20 19l-1 2.25L18 19l-2.25-1L18 17zm0-12l1 2.25L22.25 6L20 7l-1 2.25L18 7l-2.25-1L18 5z"/>
                    </svg>
                  </span>
                  AI Help
                </div>
              </div>
            </div>
          </div>

          <div className="path-card-new">
            <h3>One connected learning path</h3>
            <p>60,000+ members from 60+ countries</p>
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
