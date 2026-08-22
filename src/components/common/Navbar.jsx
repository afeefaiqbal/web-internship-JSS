import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useModal } from '../../context/ModalContext';
import logoImg from '../../assets/images/logo.png';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#hero');
  const { openModal } = useModal();
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMobileNav = () => {
    setMobileOpen((prev) => !prev);
  };

  const closeMobileNav = () => {
    setMobileOpen(false);
  };

  const handleNavClick = (e, targetId) => {
    closeMobileNav();
    if (location.pathname !== '/') {
      navigate('/' + targetId);
    } else {
      e.preventDefault();
      setActiveLink(targetId);
      const el = document.querySelector(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Scrollspy logic for home page
  useEffect(() => {
    if (location.pathname !== '/') return;

    const sectionIds = ['#hero', '#programs', '#courses', '#community'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + (window.innerHeight / 3);

      let current = '#hero';

      sectionIds.forEach((id) => {
        const section = document.getElementById(id.substring(1)) || document.querySelector(id);

        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (window.scrollY >= sectionTop - 160 && window.scrollY < sectionTop + sectionHeight - 160) {
            current = id;
          }
        }
      });

      setActiveLink(current);
    };

    // Run once when page loads
    handleScroll();

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname]);

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={() => { closeMobileNav(); window.scrollTo(0, 0); }}>
        <img src={logoImg} alt="iTech4D Logo" className="logo-img" />
      </Link>

      <nav className={`nav-links ${mobileOpen ? 'open' : ''}`}>
        <a
          href="#hero"
          className={location.pathname === '/' && activeLink === '#hero' ? 'active-link' : ''}
          onClick={(e) => handleNavClick(e, '#hero')}
        >
          Home
        </a>
        <a
          href="#programs"
          className={location.pathname === '/' && activeLink === '#programs' ? 'active-link' : ''}
          onClick={(e) => handleNavClick(e, '#programs')}
        >
          Programs
        </a>
        <a
          href="#courses"
          className={location.pathname === '/' && activeLink === '#courses' ? 'active-link' : ''}
          onClick={(e) => handleNavClick(e, '#courses')}
        >
          Courses
        </a>
        <a
          href="#community"
          className={location.pathname === '/' && activeLink === '#community' ? 'active-link' : ''}
          onClick={(e) => handleNavClick(e, '#community')}
        >
          Community
        </a>
        <Link
          to="/membership"
          className={location.pathname.startsWith('/membership') ? 'active-link' : ''}
          onClick={closeMobileNav}
        >
          Membership
        </Link>
        <div className="mobile-only-auth">
          <button
            className="mobile-login-link"
            onClick={() => {
              closeMobileNav();
              openModal('referral');
            }}
          >
            Log In
          </button>
          <button
            className="mobile-register-btn"
            onClick={() => {
              closeMobileNav();
              openModal('referral');
            }}
          >
            Create Account
          </button>
        </div>
      </nav>

      <div className={`nav-right ${mobileOpen ? 'open' : ''}`}>
        <button
          className="btn btn-outline-blue"
          onClick={() => {
            closeMobileNav();
            openModal('referral');
          }}
        >
          Log In
        </button>
        <button
          className="btn btn-blue"
          onClick={() => {
            closeMobileNav();
            openModal('referral');
          }}
        >
          Create Account
        </button>
      </div>

      <button
        className={`nav-toggle ${mobileOpen ? 'open' : ''}`}
        onClick={toggleMobileNav}
        aria-label="Toggle Navigation"
      >
        <span></span>
      </button>
    </header>
  );
};

export default Navbar;
