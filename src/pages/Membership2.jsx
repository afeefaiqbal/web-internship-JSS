import React from 'react';
import { useModal } from '../context/ModalContext';
import '../styles/membership2.css';

const Membership2 = () => {
  const { openRegisterModal, openFaqModal, showToast } = useModal();

  const faqAnswers = {
    cancel: {
      title: 'Can I cancel anytime?',
      body: "Yes. Premium is billed monthly or yearly with no long-term contract. You can cancel from your account settings at any time, and you'll keep access until the end of your current billing period."
    },
    certificates: {
      title: 'Do I get certificates?',
      body: 'Yes. Every certificate program includes a project-based certificate you earn on completion. Certificates can be added to your resume, LinkedIn profile, or portfolio.'
    },
    switch: {
      title: 'Can I switch between programs?',
      body: 'Absolutely. Premium membership unlocks all programs at once, so you can move between IT Support, Cloud, Cybersecurity, and more, whenever you like, with no extra fees.'
    },
    trial: {
      title: 'Is there a free trial?',
      body: "There's no separate trial, but our Free plan gives you 3 months of access to selected foundation courses so you can try the platform before upgrading to Premium."
    },
    help: {
      title: 'What if I need help?',
      body: 'You can reach our helpdesk any time at support@jobskillshare.org, or join our Discord community to ask questions and get help from mentors and fellow members.'
    },
    refunds: {
      title: 'Do you offer refunds?',
      body: "If you're not satisfied within the first 7 days of a paid plan, contact support@jobskillshare.org and we'll process a full refund, no questions asked."
    }
  };

  const handleFaqClick = (key) => {
    const faq = faqAnswers[key];
    if (faq) {
      openFaqModal(faq.title, faq.body);
    }
  };

  const handleScrollTo = (e, id) => {
    if (e) e.preventDefault();
    const targetId = id.startsWith('#') ? id.substring(1) : id;
    const el = document.getElementById(targetId);
    if (el) {
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="membership2-page">
      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, var(--navy), var(--navy-2))', color: '#fff', textAlign: 'center', padding: '90px 24px 70px' }}>
        <div className="container">
          <span className="eyebrow on-dark">PREMIUM MEMBERSHIP</span>
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, marginTop: '16px', letterSpacing: '-1px' }}>
            Accelerate Your IT Career with Unlimited Access
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#94a3b8', maxWidth: '640px', margin: '16px auto 36px', lineHeight: 1.6 }}>
            Gain complete access to all Certificate Programs, 100+ focused IT Courses, hands-on practice labs, and AI career tools.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn btn-blue"
              style={{ padding: '14px 28px', fontSize: '15px' }}
              onClick={(e) => handleScrollTo(e, '#pricing')}
            >
              Get Started Now →
            </button>
            <button
              className="btn btn-outline-white"
              style={{ padding: '14px 28px', fontSize: '15px' }}
              onClick={(e) => handleScrollTo(e, '#benefits')}
            >
              Explore All Features
            </button>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits">
        <div className="container">
          <div className="head-wrap">
            <span className="eyebrow">WHAT'S INCLUDED</span>
            <h2 className="section-title">Everything you need to get job-ready</h2>
            <p className="section-sub">
              Combining theory, practice, certificates, and community support in one platform.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {[
              { icon: '🎓', title: 'All Certificate Programs', desc: 'Unlock roadmaps for IT Support, Systems Administration, Cybersecurity, and Cloud Engineering.' },
              { icon: '⚗', title: 'Hands-On Practice Labs', desc: 'Build confidence configuring Windows Server, Active Directory, Cisco routers, and Azure.' },
              { icon: '✦', title: 'AI Lesson Tutor', desc: 'Ask lesson-grounded questions and get instant technical assistance while studying.' },
              { icon: '📜', title: 'Verified Certificates', desc: 'Earn downloadable completion certificates to add to your resume and LinkedIn profile.' },
              { icon: '💼', title: 'Career Prep Tools', desc: 'Resume review guidelines, interview preparation scenarios, and job search strategies.' },
              { icon: '💬', title: 'Discord Community', desc: 'Connect with over 60,000 learners and mentors for active help and networking.' }
            ].map((benefit, idx) => (
              <div
                key={idx}
                style={{
                  background: '#fff',
                  border: '1px solid var(--border)',
                  borderRadius: '14px',
                  padding: '28px',
                  textAlign: 'left'
                }}
              >
                <div style={{ fontSize: '28px', marginBottom: '14px' }}>{benefit.icon}</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>{benefit.title}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="head-wrap">
            <span className="eyebrow">MEMBERSHIP PLANS</span>
            <h2 className="section-title">Simple, transparent pricing</h2>
            <p className="section-sub">Choose the membership plan that matches your training timeline.</p>
          </div>

          <div className="pricing-grid">
            {/* Free */}
            <div className="price-card">
              <div className="price-top">
                <h3>Free Plan</h3>
                <span className="price-pill blue">3 MONTHS ACCESS</span>
              </div>
              <div className="price-amount">$0.00</div>
              <div className="price-period">No credit card required</div>
              <div className="price-desc">Try foundational courses and community resources before upgrading.</div>
              <ul className="price-features">
                <li>Selected foundation courses</li>
                <li>3 months platform access</li>
                <li>Discord community access</li>
              </ul>
              <button
                className="btn btn-outline-blue price-btn"
                onClick={() => openRegisterModal('Free Access', '$0.00')}
              >
                Start Free →
              </button>
            </div>

            {/* Premium Monthly */}
            <div className="price-card best">
              <div className="price-top">
                <h3>Premium Monthly</h3>
                <span className="price-pill purple">POPULAR</span>
              </div>
              <div className="price-amount">$50.00</div>
              <div className="price-period">per month · cancel anytime</div>
              <div className="price-desc">Full access to all programs, courses, labs, and certificates.</div>
              <ul className="price-features">
                <li>Unlimited access to all Certificate Programs</li>
                <li>Full 100+ Course Library</li>
                <li>Guided Labs & AI Lesson Tutor</li>
                <li>Course Completion Certificates</li>
              </ul>
              <button
                className="btn btn-blue price-btn"
                onClick={() => openRegisterModal('Premium Monthly', '$50.00/mo')}
              >
                Join Monthly →
              </button>
            </div>

            {/* Premium Yearly */}
            <div className="price-card">
              <div className="price-top">
                <h3>Premium Yearly</h3>
                <span className="price-pill blue">BEST VALUE</span>
              </div>
              <div className="price-amount">$549.00</div>
              <div className="price-period">per year · save over 8%</div>
              <div className="price-desc">Complete 12-month access for dedicated long-term career growth.</div>
              <ul className="price-features">
                <li>Everything in Premium Monthly</li>
                <li>12 full months access</li>
                <li>Priority helpdesk support</li>
                <li>Full lab catalog & roadmap updates</li>
              </ul>
              <button
                className="btn btn-outline-blue price-btn"
                onClick={() => openRegisterModal('Premium Yearly', '$549.00/yr')}
              >
                Join Yearly →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="container">
          <div className="head-wrap">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Common Questions</h2>
            <p className="section-sub">Everything you need to know about Premium membership.</p>
          </div>

          <div className="faq-grid">
            <div className="faq-item" onClick={() => handleFaqClick('cancel')}>
              Can I cancel anytime? <span className="arrow">⌄</span>
            </div>
            <div className="faq-item" onClick={() => handleFaqClick('certificates')}>
              Do I get certificates? <span className="arrow">⌄</span>
            </div>
            <div className="faq-item" onClick={() => handleFaqClick('switch')}>
              Can I switch between programs? <span className="arrow">⌄</span>
            </div>
            <div className="faq-item" onClick={() => handleFaqClick('trial')}>
              Is there a free trial? <span className="arrow">⌄</span>
            </div>
            <div className="faq-item" onClick={() => handleFaqClick('help')}>
              What if I need help? <span className="arrow">⌄</span>
            </div>
            <div className="faq-item" onClick={() => handleFaqClick('refunds')}>
              Do you offer refunds? <span className="arrow">⌄</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Membership2;
