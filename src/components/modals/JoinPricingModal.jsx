import React from 'react';
import { useModal } from '../../context/ModalContext';

const JoinPricingModal = () => {
  const { activeModal, closeModal, openRegisterModal } = useModal();

  if (activeModal !== 'join') return null;

  const handleSelectPlan = (planName, planPrice) => {
    openRegisterModal(planName, planPrice);
  };

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target.classList.contains('modal-overlay')) closeModal();
      }}
    >
      <div className="join-modal">
        <button className="modal-close" onClick={closeModal} aria-label="Close">
          ✕
        </button>

        <span className="join-eyebrow">Membership Plans</span>
        <h2>Choose the membership that fits your career goals</h2>
        <div className="join-sub">
          Unlock practical IT certificate programs, courses, hands-on practice, and member tools with secure checkout powered by{' '}
          <span className="stripe-mark">
            <span className="dot">S</span> Stripe
          </span>
        </div>

        <hr className="join-divider" />

        <div className="pricing-grid">
          {/* Free Access */}
          <div className="price-card">
            <div className="price-top">
              <h3>Free Access</h3>
              <span className="price-pill blue">GET STARTED</span>
            </div>
            <div className="price-amount">$0.00</div>
            <div className="price-period">3 months free access</div>
            <div className="price-desc">
              Explore foundational courses and community resources before upgrading.
            </div>
            <ul className="price-features">
              <li>Access to selected Free Courses</li>
              <li>3 months of platform access</li>
              <li>Community Discord access</li>
              <li>Learning path helper access</li>
            </ul>
            <button
              className="btn btn-outline-blue price-btn"
              onClick={() => handleSelectPlan('Free Access', '$0.00')}
            >
              Start Free Account →
            </button>
          </div>

          {/* Premium Monthly */}
          <div className="price-card best">
            <div className="price-top">
              <h3>Premium Monthly</h3>
              <span className="price-pill purple">MOST POPULAR</span>
            </div>
            <div className="price-amount">$50.00</div>
            <div className="price-period">per month · Billed monthly</div>
            <div className="price-desc">
              Full access to all Certificate Programs, Courses, and Premium features on a flexible plan.
            </div>
            <ul className="price-features">
              <li>All Certificate Programs & Roadmaps</li>
              <li>Full access to 100+ IT Courses</li>
              <li>Course Completion Certificates</li>
              <li>AI Lesson Tutor & Career Tools</li>
              <li>Cancel anytime from settings</li>
            </ul>
            <button
              className="btn btn-blue price-btn"
              onClick={() => handleSelectPlan('Premium Monthly', '$50.00/mo')}
            >
              Get Premium Monthly →
            </button>
          </div>

          {/* Premium Yearly */}
          <div className="price-card">
            <div className="price-top">
              <h3>Premium Yearly</h3>
              <span className="price-pill blue">BEST VALUE</span>
            </div>
            <div className="price-amount">$549.00</div>
            <div className="price-period">per year · Save over 8%</div>
            <div className="price-desc">
              Complete annual access for committed learners building long-term technology careers.
            </div>
            <ul className="price-features">
              <li>Everything in Premium Monthly</li>
              <li>12 full months of unlimited learning</li>
              <li>Priority Helpdesk Support</li>
              <li>Full Lab Catalog access</li>
              <li>Best value for full-year learning</li>
            </ul>
            <button
              className="btn btn-outline-blue price-btn"
              onClick={() => handleSelectPlan('Premium Yearly', '$549.00/yr')}
            >
              Get Premium Yearly →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinPricingModal;
