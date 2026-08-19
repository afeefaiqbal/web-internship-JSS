import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';
import logoImg from '../../assets/images/logo.png';

const Footer = () => {
  const { showToast, openModal } = useModal();
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToId = (id) => {
    if (location.pathname !== '/') {
      navigate('/' + id);
    } else {
      const el = document.querySelector(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand" onClick={() => window.scrollTo(0, 0)}>
            <img src={logoImg} alt="iTech4D Logo" className="logo-img" />
          </Link>
          <p>Practical technology training designed for real-world IT roles and career growth.</p>
          <p className="bold">Build Job-Ready IT Skills</p>
          <div className="social-row">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                showToast('Opening YouTube…');
              }}
              aria-label="YouTube"
            >
              ▶
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                showToast('Opening Facebook…');
              }}
              aria-label="Facebook"
            >
              f
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                showToast('Opening LinkedIn…');
              }}
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                showToast('Opening Discord…');
              }}
              aria-label="Discord"
            >
              💬
            </a>
          </div>
        </div>

        <div>
          <h5>EXPLORE TRAINING</h5>
          <ul className="footer-links" id="footerExplore">
            <li onClick={() => navigate('/certificate')}>Certificate Programs</li>
            <li onClick={() => navigate('/certificate#courses')}>Individual IT Courses</li>
            <li onClick={() => scrollToId('#programs')}>All Programs</li>
            <li onClick={() => openModal('referral')}>Membership Options</li>
          </ul>
        </div>

        <div>
          <h5>MEMBER RESOURCES</h5>
          <ul className="footer-links" id="footerMember">
            <li onClick={() => navigate('/membership')}>My Membership</li>
            <li onClick={() => navigate('/membership2')}>Premium Benefits</li>
            <li onClick={() => openModal('referral')}>Sign In to Platform</li>
            <li onClick={() => openModal('referral')}>Create Free Account</li>
          </ul>
        </div>

        <div>
          <h5>CONTACT US</h5>
          <ul className="contact-list">
            <li>
              <span>📍</span> 15524 New Hampshire Ave, Silver Spring, MD 20905
            </li>
            <li>
              <span>✉️</span> support@jobskillshare.org
            </li>
            <li>
              <span>💼</span> sales@jobskillshare.org
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="left">© 2026 JobSkillShare. All rights reserved.</div>
        <div className="right">Learn practical skills. Build career confidence.</div>
      </div>
    </footer>
  );
};

export default Footer;
