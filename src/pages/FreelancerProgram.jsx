import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import '../styles/program.css';

const FreelancerProgram = () => {
  const navigate = useNavigate();
  const { openModal } = useModal();

  const [activeFaq, setActiveFaq] = useState(null);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);




  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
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

  const programData = {
    title: 'Become a Freelancer | Skills-to-Income Program',
    tagline: 'Transform Your Skills into a Sustainable Freelance Career',
    desc: 'This program provides comprehensive training to help you start and grow a successful freelance business.',
    coursesCount: '2',
    lessonsCount: '63',
    estTime: '15 hours 0 min',
    difficulty: 'Intermediate to Advanced',
    coverImg: 'https://www.jobskillshare.org/wp-content/uploads/2025/09/sellskills.jpg',
    overviewLead: 'The "Become a Freelancer | Skills-to-Income Program" is designed to equip you with the knowledge and skills needed to turn your talents into a profitable freelance career. Through a structured sequence of courses, you will learn to navigate and excel in online freelancing platforms, create high-value service offerings, and build a sustainable business.',
    overviewHighlights: 'Learn essential strategies for platform success on Fiverr, Upwork, and LinkedIn, create high-value packages, price services with confidence, and establish long-term client relationships.',
    outcomes: [
      'Develop a freelancing business strategy',
      'Optimize online freelance profiles for conversion',
      'Create and market high-performing gigs',
      'Generate leads and acquire high-paying clients',
      'Develop a structured freelance operating system',
      'Create high-value service packages',
      'Price services effectively and negotiate contracts',
      'Maintain long-term client relationships',
      'Build a recognizable personal brand'
    ],
    careers: [
      'Freelance Specialist',
      'Professional Consultant',
      'Client Relationship Manager',
      'Independent Tech Contractor'
    ],
    skillCategories: [
      {
        title: 'Platform & Tech Setup',
        icon: '💻',
        count: '6 skills',
        skills: ['Setting Up Online Profiles', 'Keyword Research & SEO', 'Using Project Management Tools', 'Creating SOPs', 'Managing Digital Contracts', 'Time Tracking & Invoicing']
      },
      {
        title: 'Business & Client Growth',
        icon: '📈',
        count: '7 skills',
        skills: ['Client Acquisition', 'Personal Branding', 'Marketing Outreach', 'Client Communication', 'Sales Negotiation', 'Objection Handling', 'Client Onboarding']
      }
    ],
    techStack: [
      'Fiverr',
      'Upwork',
      'LinkedIn',
      'Dribble',
      'Behance',
      'Asana',
      'Trello',
      'Slack',
      'Monday.com',
      'Google Drive',
      'Calendly',
      'Zapier',
      'Notion'
    ],
    roadmap: [
      { step: '1', stage: 'Single Course Certification', title: 'Freelancing – Sell Your Skills and Make Money Online', desc: 'Begin with a comprehensive guide to freelancing and establishing a successful gig presence.' },
      { step: '2', stage: 'Professional Development', title: 'The Complete Freelance Playbook (Advanced Edition)', desc: 'Advance to structured systems for scaling and sustaining a freelance business.' }
    ],
    courses: [
      {
        num: 1,
        stage: 'Single Course Certification',
        title: 'Freelancing – Sell Your Skills and Make Money Online',
        desc: 'Turn your skills into a sustainable income with a comprehensive guide to freelancing. From basics to advanced strategies, learn to navigate platforms like Fiverr, Upwork, and LinkedIn.',
        meta: '4 hours 0 min',
        tags: ['Intro to Freelancing', 'Fiverr Mastery', 'Creating Fiverr Gigs', 'Growth Strategies'],
        skills: 'Freelancing basics · Platform navigation · Profile optimization · Keyword research · Gig creation · Marketing strategies'
      },
      {
        num: 2,
        stage: 'Professional Development',
        title: 'The Complete Freelance Playbook (Advanced Edition)',
        desc: 'Master the art of advanced freelancing with a structured system to build and scale a career. Learn to create high-value services, price confidently, secure clients, and establish a sustainable business.',
        meta: '11 hours 0 min',
        tags: ['Freelance Systems & Tools', 'High-Value Service Creation', 'Sales & Client Closing', 'Client Retention'],
        skills: 'Creating Freelance Systems · Service Pricing · Client Communication · Proposal Writing · Brand Building'
      }
    ],
    projects: [
      { num: 'Activity 1', title: 'Setting up a Fiverr account' },
      { num: 'Activity 2', title: 'Creating a gig on Fiverr' },
      { num: 'Activity 3', title: 'Optimizing LinkedIn profile' },
      { num: 'Activity 4', title: 'Designing a freelance operating system' },
      { num: 'Activity 5', title: 'Creating a service offering package' },
      { num: 'Activity 6', title: 'Developing a proposal system' },
      { num: 'Activity 7', title: 'Building a personal brand strategy' }
    ],
    jobs: [
      'Finding clients online',
      'Negotiating gig prices',
      'Building a personal brand',
      'Managing client onboarding',
      'Negotiating contracts',
      'Developing client relationships',
      'Creating reusable SOPs'
    ],
    reviews: [
      {
        name: 'Samantha Reed',
        role: 'Independent Tech Consultant',
        course: 'Freelancing – Sell Your Skills and Make Money Online',
        rating: '5.0',
        duration: '2:14',
        stars: '★★★★★',
        quote: '"This program gave me the blueprint to land my first 3 recurring monthly clients on Upwork and LinkedIn. Absolutely priceless!"'
      },
      {
        name: 'Jordan Brooks',
        role: 'Freelance Specialist',
        course: 'The Complete Freelance Playbook (Advanced Edition)',
        rating: '5.0',
        duration: '1:50',
        stars: '★★★★★',
        quote: '"Creating high-value service packages and automated proposal systems allowed me to double my hourly rate within two months."'
      }
    ],
    faqs: [
      { q: 'Who is this program for?', a: 'This program is ideal for individuals looking to build a freelancing business, turn technical skills into revenue, and work independently.' },
      { q: 'What is the main focus of the program?', a: 'The focus is on enabling you to turn your skills into a sustainable freelance career, covering everything from setting up profiles to advanced client management.' }
    ]
  };

  const currentReview = programData.reviews[activeReviewIndex % programData.reviews.length];

  return (
    <div className="jss-program-page">
      {/* BREADCRUMB */}
      <div className="jss-breadcrumb-container">
        <nav className="jss-course-breadcrumb" aria-label="Breadcrumb">
          <span onClick={() => navigate('/')}>Home</span>
          <span className="sep">&rsaquo;</span>
          <span onClick={() => navigate('/certificate')}>Certificate Programs</span>
          <span className="sep">&rsaquo;</span>
          <span className="current">{programData.title}</span>
        </nav>
      </div>

      {/* HERO SECTION */}
      <section className="jss-program-hero is-new-visitor">
        <div className="jss-hero-container">
          <div className="jss-program-hero-copy">
            <span className="jss-program-eyebrow">JobSkillShare Certificate Program</span>
            <h1>{programData.title}</h1>
            <p className="jss-program-tagline">{programData.tagline}</p>
            <p className="jss-program-desc">{programData.desc}</p>

            <div className="jss-program-stats">
              <span><strong>{programData.coursesCount}</strong>Courses</span>
              <span><strong>{programData.lessonsCount}</strong>Lessons</span>
              <span><strong>{programData.estTime}</strong>Estimated time</span>
              <span><strong>{programData.difficulty}</strong>Difficulty</span>
            </div>

            <div className="jss-course-ctas">
              <button className="jss-course-btn is-primary" onClick={() => openModal('referral')}>
                Continue Program
              </button>
              <button className="jss-course-btn is-secondary" onClick={(e) => handleScrollTo(e, '#program-courses')}>
                View Curriculum
              </button>
            </div>

            <div className="jss-program-assurance">
              <span>Preview before joining</span>
              <span>Recommended learning order</span>
              <span>Progress saved after login</span>
            </div>
          </div>

          <div className="jss-program-cover">
            <div className="jss-cover-image-box">
              <img
                src={programData.coverImg}
                alt={programData.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="jss-cover-fallback" style={{ display: 'none' }}>
                <svg viewBox="0 0 64 64" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 12h48v32H8z" />
                  <path d="M24 52h16M32 44v8" />
                  <circle cx="20" cy="24" r="3" fill="currentColor" />
                  <circle cx="30" cy="24" r="3" fill="currentColor" />
                  <circle cx="40" cy="24" r="3" fill="currentColor" />
                </svg>
              </div>
            </div>
            <div className="jss-program-cover-note">
              <strong>Your learning path</strong>
              <span>{programData.coursesCount} Courses · {programData.lessonsCount} Lessons</span>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY QUICK NAV */}
      <nav className="jss-program-quick-nav" aria-label="Program page sections">
        <div className="jss-quick-nav-inner">
          <span className="jump-title">Jump to</span>
          <a href="#program-overview" onClick={(e) => handleScrollTo(e, '#program-overview')}>Overview</a>
          <a href="#program-outcomes" onClick={(e) => handleScrollTo(e, '#program-outcomes')}>Outcomes</a>
          <a href="#program-skills" onClick={(e) => handleScrollTo(e, '#program-skills')}>Skills</a>
          <a href="#program-roadmap" onClick={(e) => handleScrollTo(e, '#program-roadmap')}>Roadmap</a>
          <a href="#program-courses" onClick={(e) => handleScrollTo(e, '#program-courses')}>Courses</a>
          <a href="#program-projects" onClick={(e) => handleScrollTo(e, '#program-projects')}>Projects</a>
          <a href="#program-reviews" onClick={(e) => handleScrollTo(e, '#program-reviews')}>Reviews</a>
          <a href="#program-faq" onClick={(e) => handleScrollTo(e, '#program-faq')}>FAQ</a>
        </div>
      </nav>

      {/* MAIN CONTENT PANELS */}
      <main className="jss-program-main-content">
        {/* OVERVIEW SECTION */}
        <section className="jss-program-panel jss-program-overview" id="program-overview">
          <span className="jss-program-eyebrow">Program Overview</span>
          <h2>Program Overview</h2>
          <p className="lead-text">{programData.overviewLead}</p>
          <h2>Key Learning Highlights</h2>
          <p className="normal-text">{programData.overviewHighlights}</p>
        </section>

        {/* OUTCOMES & CAREER CAPABILITY GRID */}
        <div className="jss-program-capability-grid" id="program-outcomes">
          <section className="jss-program-outcome-card">
            <header className="jss-program-card-heading">
              <span className="jss-program-card-icon is-outcome" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M12 2a10 10 0 1 0 10 10h-2a8 8 0 1 1-2.34-5.66l-6.37 6.37 1.42 1.42 6.35-6.36A8 8 0 0 1 20 12h2A10 10 0 0 0 12 2Zm-1.5 14.2L6.8 12.5l1.4-1.4 2.3 2.3 5.3-5.3 1.4 1.4-6.7 6.7Z" />
                </svg>
              </span>
              <div>
                <span className="jss-program-eyebrow">Program Outcomes</span>
                <h2>What You’ll Be Able to Do</h2>
              </div>
            </header>
            <ul className="jss-program-outcome-list">
              {programData.outcomes.map((item, i) => (
                <li key={i}>
                  <span aria-hidden="true">
                    <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
                      <path d="m7.7 14.2-4-4 1.5-1.5 2.5 2.5 7.1-7.1 1.5 1.5-8.6 8.6Z" />
                    </svg>
                  </span>
                  <strong>{item}</strong>
                </li>
              ))}
            </ul>
          </section>

          <section className="jss-program-career-card">
            <header className="jss-program-card-heading">
              <span className="jss-program-card-icon is-career" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M9 4V2h6v2h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5Zm2 0h2V3h-2v1Zm9 7H4v7h16v-7ZM4 6v3h16V6H4Zm7 6h2v2h-2v-2Z" />
                </svg>
              </span>
              <div>
                <span className="jss-program-eyebrow">Your Career Path</span>
                <h2>Career Opportunities</h2>
              </div>
            </header>
            <ul className="jss-program-career-list">
              {programData.careers.map((item, i) => (
                <li key={i}>
                  <span className="left">
                    <span className="ic-sm" aria-hidden="true">💼</span>
                    <strong>{item}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* CORE SKILLS */}
        <section className="jss-program-panel jss-program-skills-panel" id="program-skills">
          <div className="jss-program-section-head">
            <div>
              <span className="jss-program-eyebrow">Core Skill Areas</span>
              <h2>Skills You’ll Build</h2>
            </div>
            <div className="jss-program-skill-summary">
              <strong>{programData.skillCategories.reduce((acc, c) => acc + c.skills.length, 0)}</strong>
              <span>core skills</span>
            </div>
          </div>
          <div className="jss-program-skill-grid">
            {programData.skillCategories.map((cat, idx) => (
              <article className="jss-program-skill-card" key={idx}>
                <header>
                  <span className="jss-program-skill-icon" aria-hidden="true">{cat.icon}</span>
                  <div>
                    <h3>{cat.title}</h3>
                  </div>
                  <span className="jss-program-skill-count">{cat.count}</span>
                </header>
                <ul>
                  {cat.skills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* TECH STACK */}
        <section className="jss-program-tech">
          <div>
            <span className="jss-program-eyebrow">Technology Stack</span>
            <h2>Technologies Covered</h2>
          </div>
          <div className="tag-row">
            {programData.techStack.map((tech, idx) => (
              <span className="jss-program-tag-pill" key={idx}>
                <span aria-hidden="true">💻</span> {tech}
              </span>
            ))}
          </div>
        </section>

        {/* LEARNING ROADMAP */}
        <section className="jss-program-panel modern-roadmap-section" id="program-roadmap">
          <div className="jss-program-section-head">
            <div>
              <span className="jss-program-eyebrow">Learning Roadmap</span>
              <h2>Your Path Through the Program</h2>
            </div>
            <span className="roadmap-stage-pill">{programData.coursesCount} Steps to Mastery</span>
          </div>

          <div className="modern-roadmap-container">
            {programData.roadmap.map((item, idx) => (
              <div className="modern-roadmap-card-item" key={idx}>
                <div className="modern-roadmap-node">
                  <span className="node-number">{item.step}</span>
                  <div className="node-line"></div>
                </div>
                <div className="modern-roadmap-card-body">
                  <div className="roadmap-card-header">
                    <span className="roadmap-badge-stage">{item.stage}</span>
                    <span className="roadmap-step-counter">Step {item.step} of {programData.coursesCount}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}

            <div className="modern-roadmap-card-item is-finish">
              <div className="modern-roadmap-node finish-node">
                <span className="node-number">✓</span>
              </div>
              <div className="modern-roadmap-card-body finish-body">
                <div className="roadmap-card-header">
                  <span className="roadmap-badge-stage finish-badge">Goal Achieved</span>
                </div>
                <h3>Certificate Program Complete</h3>
                <p>You have progressed through the complete course sequence and earned your verified JobSkillShare Certificate.</p>
              </div>
            </div>
          </div>
        </section>

        {/* COURSES LIST */}
        <section className="jss-program-panel" id="program-courses">
          <div className="jss-program-section-head">
            <div>
              <span className="jss-program-eyebrow">Program Structure</span>
              <h2>Courses in This Certificate Program</h2>
            </div>
            <p className="subtext">{programData.coursesCount} courses in recommended order</p>
          </div>

          <div className="jss-program-courses">
            {programData.courses.map((course) => (
              <article className="jss-program-course-card" key={course.num}>
                <div className="num-badge">{course.num}</div>
                <div className="body">
                  <div className="row-top">
                    <div>
                      <span className="tagline">{course.stage}</span>
                      <h4>{course.title}</h4>
                    </div>
                    <span className="dur">⏱️ {course.meta}</span>
                  </div>
                  <p className="desc">{course.desc}</p>

                  <div className="chip-row">
                    <span className="chip-label">
                      <span>📚</span> Topics:
                    </span>
                    <div className="chip-list">
                      {course.tags.map((t, i) => (
                        <span className="chip" key={i}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="jss-program-course-skills">
                    <div className="skills-heading">
                      <span className="skills-badge-icon">⚡</span>
                      <span className="skills-badge-text">Skills Introduced:</span>
                    </div>
                    <div className="skills-pills-list">
                      {(typeof course.skills === 'string' ? course.skills.split(/[·•]/) : (course.skills || [])).map((s, i) => {
                        const trimmed = typeof s === 'string' ? s.trim() : s;
                        if (!trimmed) return null;
                        return (
                          <span className="skill-pill-item" key={i}>
                            <span className="skill-dot">✓</span>
                            {trimmed}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <button className="btn-view" onClick={() => openModal('referral')}>
                  View Course &rarr;
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="jss-program-project-showcase" id="program-projects">
          <div className="jss-program-section-head">
            <div>
              <span className="jss-program-eyebrow">Practice What You Learn</span>
              <h2>Projects &amp; Hands-on Activities</h2>
            </div>
          </div>
          <div className="jss-program-project-layout">
            <div className="jss-program-project-list">
              {programData.projects.map((proj, idx) => (
                <article className="project-act-card" key={idx}>
                  <span className="jss-program-project-icon" aria-hidden="true">🛠️</span>
                  <div>
                    <small>{proj.num}</small>
                    <strong>{proj.title}</strong>
                  </div>
                </article>
              ))}
            </div>

            <aside className="jss-program-skill-lab" aria-label="Skills practiced">
              <div className="jss-program-skill-lab-head">
                <span className="jss-program-project-icon is-spark" aria-hidden="true">✨</span>
                <div>
                  <strong>Skills Practiced</strong>
                  <small>Curriculum-grounded skills</small>
                </div>
              </div>
              <div className="jss-program-floating-skills">
                {programData.techStack.map((item, idx) => (
                  <span key={idx}>{item}</span>
                ))}
              </div>
              <div className="jss-program-cloud-note">
                <strong>Cloud Services Note:</strong> AWS, Azure, and other cloud subscriptions are not included with membership. Members use their own cloud accounts or JobSkillShare provided practice sandboxes.
              </div>
            </aside>
          </div>
        </section>

        {/* JOBS YOU'LL BE READY FOR */}
        <section className="jss-program-panel is-jobs jss-program-jobs">
          <div className="jss-program-section-head">
            <div>
              <span className="jss-program-eyebrow">Career Direction</span>
              <h2>Jobs You’ll Be Ready For</h2>
            </div>
          </div>
          <div className="jobs-row">
            {programData.jobs.map((job, idx) => (
              <span className="job-pill" key={idx}>
                <span className="arrow">&rarr;</span> {job}
              </span>
            ))}
          </div>
        </section>

        {/* PROGRAM REVIEWS */}
        <section className="jss-course-reviews jss-program-reviews screenshot-reviews-section" id="program-reviews">
          <div className="screenshot-reviews-head">
            <div>
              <span className="eyebrow-blue-sm">LEARNER EXPERIENCES</span>
              <h2>What learners say</h2>
            </div>
            <div className="screenshot-rating-header">
              <strong>5.0 ★</strong> <span>from 403 Course ratings</span>
            </div>
          </div>

          <div className="screenshot-reviews-card">
            <div className="screenshot-video-box">
              <span className="video-badge">STUDENT TESTIMONIAL</span>
              <button className="play-btn-circle" aria-label="Play video testimonial">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
              <div className="video-name">{currentReview.name}</div>
              <span className="video-time-pill">{currentReview.duration}</span>
            </div>

            <div className="screenshot-review-content">
              <div className="rating-stars-row">
                <span className="stars-gold">★★★★★</span>
                <span className="rating-val">{currentReview.rating} rating</span>
              </div>

              <p className="screenshot-quote">{currentReview.quote}</p>

              <div className="author-row">
                <div className="author-avatar-blue">{currentReview.name[0]}</div>
                <div className="author-details">
                  <strong>{currentReview.name}</strong>
                  <span className="author-role">{currentReview.role}</span>
                  <span className="author-course-sub">{currentReview.course}</span>
                </div>
              </div>

              <div className="review-carousel-nav">
                <span className="nav-counter">
                  {activeReviewIndex + 1}/{programData.reviews.length}
                </span>
                <button
                  className="nav-arrow-circle"
                  onClick={() => setActiveReviewIndex((prev) => (prev - 1 + programData.reviews.length) % programData.reviews.length)}
                  aria-label="Previous review"
                >
                  &larr;
                </button>
                <button
                  className="nav-arrow-circle"
                  onClick={() => setActiveReviewIndex((prev) => (prev + 1) % programData.reviews.length)}
                  aria-label="Next review"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="jss-program-panel" id="program-faq">
          <div className="jss-program-section-head">
            <div>
              <span className="jss-program-eyebrow">Have Questions?</span>
              <h2>Frequently Asked Questions</h2>
            </div>
          </div>

          <div className="faq-list">
            {programData.faqs.map((faqItem, idx) => (
              <div key={idx} className={`faq-item ${activeFaq === idx ? 'open' : 'closed'}`} onClick={() => toggleFaq(idx)}>
                <div className="faq-head">
                  <span className="q">{faqItem.q}</span>
                  <span className="faq-toggle">{activeFaq === idx ? '−' : '+'}</span>
                </div>
                {activeFaq === idx && (
                  <div className="a">
                    <p>{faqItem.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cta">
          <span className="eyebrow">Start Your Learning Journey</span>
          <h2>Enroll in the {programData.title}</h2>
          <p>Transform your skills into a profitable, sustainable freelance career.</p>
          <button className="btn-primary" onClick={() => openModal('referral')}>
            Create Free Account &rarr;
          </button>
        </section>
      </main>
    </div>
  );
};

export default FreelancerProgram;
