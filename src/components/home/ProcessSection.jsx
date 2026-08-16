import React from 'react';

const ProcessSection = () => {
  return (
    <section className="section" style={{ background: 'var(--bg-light)' }}>
      <div className="section-head center">
        <span className="eyebrow eyebrow-blue">A Clear Way Forward</span>
        <h2>Turn learning into practical progress</h2>
      </div>

      <div className="process-grid">
        <div className="process-card">
          <div className="process-icon-wrap">
            <div className="process-icon">🧭</div>
            <div className="process-num">01</div>
          </div>
          <h4>Choose your path</h4>
          <p>Start with a complete Program or one focused Course.</p>
        </div>

        <div className="process-card">
          <div className="process-icon-wrap">
            <div className="process-icon">🎓</div>
            <div className="process-num">02</div>
          </div>
          <h4>Learn and practice</h4>
          <p>Build understanding through lessons, examples, and labs.</p>
        </div>

        <div className="process-card">
          <div className="process-icon-wrap">
            <div className="process-icon">🔔</div>
            <div className="process-num">03</div>
          </div>
          <h4>Complete and apply</h4>
          <p>Track progress and apply your skills with greater confidence.</p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
