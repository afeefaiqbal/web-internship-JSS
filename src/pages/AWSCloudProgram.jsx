import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import '../styles/program.css';

const AWSCloudProgram = () => {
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
    title: 'AWS Cloud Engineer Certificate Program',
    tagline: 'Become an AWS Certified Cloud Engineer',
    desc: 'Master the skills needed for AWS Cloud engineering and management, gaining expertise in architectural, operational, and DevOps tools.',
    coursesCount: '3',
    lessonsCount: '177',
    estTime: '36 hours 0 min',
    difficulty: 'Intermediate to Advanced',
    coverImg: 'https://www.jobskillshare.org/wp-content/uploads/2024/01/Aws-cloud-administrator-fundamentals.jpg',
    overviewLead: 'The AWS Cloud Engineer Certificate Program is designed to develop comprehensive expertise in managing and optimizing AWS infrastructure. The program progresses through foundational cloud administration to specialized DevOps engineering capabilities, with a strong emphasis on practical application and real-world scenarios.',
    overviewHighlights: 'Students begin by understanding core components of AWS, continue with advanced strategies for cloud resource management, and culminate with specialized skills in DevOps practices using AWS technologies.',
    outcomes: [
      'Understand AWS core services and architecture',
      'Manage and configure virtual networks and storage',
      'Implement security groups and access controls',
      'Deploy and manage AWS instances',
      'Secure management environments',
      'Optimize computing resources',
      'Manage and monitor AWS infrastructure',
      'Enable network security and connectivity',
      'Utilize AWS serverless computing'
    ],
    careers: [
      'Entry-level AWS Cloud Administrator',
      'Junior Cloud Engineer',
      'AWS Cloud Engineer',
      'Cloud Administrator'
    ],
    skillCategories: [
      {
        title: 'Technical Skills',
        icon: '☁️',
        count: '5 skills',
        skills: ['AWS Service Management', 'Cloud Computing', 'Virtual Networking', 'Data Storage Management', 'AWS Infrastructure Management']
      },
      {
        title: 'Professional Skills',
        icon: '🚀',
        count: '6 skills',
        skills: ['Problem-solving', 'Analytical Thinking', 'Infrastructure Optimization', 'Security Best Practices', 'Project Management', 'Collaboration']
      }
    ],
    techStack: [
      'AWS',
      'EC2',
      'Elastic Block Storage',
      'VPC',
      'S3',
      'RDS',
      'IAM',
      'CloudWatch',
      'CloudTrail',
      'Docker',
      'Terraform',
      'Jenkins'
    ],
    roadmap: [
      { step: '1', stage: 'Foundational', title: 'AWS Cloud Administrator | Fundamentals', desc: 'Gain a foundational understanding of AWS services with practical application through hands-on labs.' },
      { step: '2', stage: 'Course Completion', title: 'AWS Cloud Administrator Course | Advance', desc: 'Build advanced skills for managing AWS infrastructure, focusing on engineering tasks and configuration.' },
      { step: '3', stage: 'Specialized', title: 'AWS DevOps Engineer Certificate', desc: 'Master AWS DevOps tools and methodologies, including version control and continuous deployment.' }
    ],
    courses: [
      {
        num: 1,
        stage: 'Foundational',
        title: 'AWS Cloud Administrator | Fundamentals',
        desc: 'This course provides a foundational understanding of AWS services, focusing on practical application through hands-on labs.',
        meta: '6 hours 0 min',
        tags: ['AWS Fundamentals', 'VPC Subnet Routing', 'EC2 Elastic Compute', 'EBS Storage'],
        skills: 'AWS Management · Networking · Storage Solutions · Backup and Restore · Instance Management · Security Implementation'
      },
      {
        num: 2,
        stage: 'Course Completion',
        title: 'AWS Cloud Administrator Course | Advance',
        desc: 'The AWS Cloud Administrator Course | Advance equips professionals with in-depth skills to manage AWS infrastructure effectively, focusing on cloud engineering tasks.',
        meta: '10 hours 0 min',
        tags: ['IAM Identity & Access', 'EC2 Compute', 'Multi-Factor Auth', 'AWS Billing'],
        skills: 'User and group configuration · Computing resource management · Implementing MFA · Cost management and billing analysis · Policy and role management'
      },
      {
        num: 3,
        stage: 'Specialized',
        title: 'AWS DevOps Engineer Certificate',
        desc: 'AWS DevOps Engineer Certification focuses on mastering DevOps tools and methodologies with AWS, covering key technologies and practical projects.',
        meta: '20 hours 0 min',
        tags: ['Git Version Control', 'Docker Microservices', 'Terraform IaC', 'Ansible Management'],
        skills: 'Version Control · Containerization · Infrastructure as Code · Continuous Integration/Delivery · Container Orchestration · System Monitoring'
      }
    ],
    projects: [
      { num: 'Activity 1', title: 'AWS labs focused on VPC' },
      { num: 'Activity 2', title: 'EC2 Configuration' },
      { num: 'Activity 3', title: 'EBS Management' },
      { num: 'Activity 4', title: 'Security Group Setup' },
      { num: 'Activity 5', title: 'Create and manage AWS accounts' },
      { num: 'Activity 6', title: 'Configure IAM users and groups' },
      { num: 'Activity 7', title: 'Set up MFA for users' },
      { num: 'Activity 8', title: 'Implement AutoScaling groups' },
      { num: 'Activity 9', title: 'Deploy resources using CloudFormation' },
      { num: 'Activity 10', title: 'Project with Docker' },
      { num: 'Activity 11', title: 'Project with Jenkins and Maven' },
      { num: 'Activity 12', title: 'Kubernetes deployment project' }
    ],
    jobs: [
      'AWS Cloud Administration',
      'Resource Optimization',
      'Security Management',
      'Cost Optimization',
      'Build CI/CD Pipelines',
      'Orchestrate Containers'
    ],
    reviews: [
      {
        name: 'Michael Scott',
        role: 'Cloud Architect Student',
        course: 'AWS Cloud Administrator Course | Advance',
        rating: '5.0',
        duration: '2:14',
        stars: '★★★★★',
        quote: '"I really enjoyed this course! Creating NACL controls for inbound/outbound traffic and managing EC2 instances in real AWS lab environments gave me real confidence."'
      },
      {
        name: 'Sarah Connor',
        role: 'DevOps Engineer',
        course: 'AWS DevOps Engineer Certificate',
        rating: '5.0',
        duration: '1:45',
        stars: '★★★★★',
        quote: '"Well-structured and comprehensive introduction to AWS DevOps. Covered CodePipeline, CloudFormation, Docker, and CI/CD best practices seamlessly."'
      },
      {
        name: 'David Wallace',
        role: 'Cloud Admin',
        course: 'AWS Cloud Administrator | Fundamentals',
        rating: '5.0',
        duration: '3:05',
        stars: '★★★★★',
        quote: '"Learned how to create VPCs, Subnets, Internet Gateways, and route tables step by step. Highly recommended for anyone entering cloud engineering!"'
      }
    ],
    faqs: [
      { q: 'What is the primary focus of the program?', a: 'The program focuses on mastering AWS services for cloud engineering and DevOps roles.' },
      { q: 'Are there any prerequisites?', a: 'Basic computer skills, networking concepts, and AWS knowledge are recommended prerequisites.' },
      { q: 'What career opportunities can this program lead to?', a: 'The program prepares you for roles such as AWS Cloud Administrator, Junior Cloud Engineer, and AWS Cloud Engineer.' }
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
          <p>Master the skills needed for AWS Cloud engineering and management.</p>
          <button className="btn-primary" onClick={() => openModal('referral')}>
            Create Free Account &rarr;
          </button>
        </section>
      </main>
    </div>
  );
};

export default AWSCloudProgram;
