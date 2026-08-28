import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, useNavigationType } from 'react-router-dom';
import { useModal } from '../context/ModalContext';
import { getCoverImage } from '../utils/coverImages';
import marcusImg from '../assets/images/student_marcus.jpg';
import aaliyahImg from '../assets/images/student_aaliyah.jpg';
import kunalImg from '../assets/images/student_kunal.jpg';
import '../styles/certificate.css';

/* ========== SVG ICON PATHS (matches original HTML) ========== */
const THUMB_ICONS = {
  itsupport: '<path d="M8 12h48v32H8z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 52h16M32 44v8" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="24" r="3" fill="currentColor"/><circle cx="30" cy="24" r="3" fill="currentColor"/><circle cx="40" cy="24" r="3" fill="currentColor"/>',
  cyber: '<path d="M32 6l20 8v14c0 14-9 24-20 30-11-6-20-16-20-30V14l20-8z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 32l6 6 12-12" fill="none" stroke="currentColor" stroke-width="2"/>',
  sec: '<path d="M32 6l20 8v14c0 14-9 24-20 30-11-6-20-16-20-30V14l20-8z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 32l6 6 12-12" fill="none" stroke="currentColor" stroke-width="2"/>',
  sysadmin: '<rect x="10" y="10" width="44" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="30" width="44" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="18" r="2" fill="currentColor"/><circle cx="18" cy="38" r="2" fill="currentColor"/>',
  azure: '<path d="M20 42h30a8 8 0 000-16 14 14 0 00-26-6A10 10 0 0010 34a8 8 0 0010 8z" fill="none" stroke="currentColor" stroke-width="2"/>',
  aws: '<path d="M20 42h30a8 8 0 000-16 14 14 0 00-26-6A10 10 0 0010 34a8 8 0 0010 8z" fill="none" stroke="currentColor" stroke-width="2"/>',
  cisco: '<circle cx="32" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="48" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="52" cy="48" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M32 16v10M32 26L16 44M32 26l16 18" stroke="currentColor" stroke-width="2"/>',
  ccna: '<circle cx="32" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="48" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="52" cy="48" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M32 16v10M32 26L16 44M32 26l16 18" stroke="currentColor" stroke-width="2"/>',
  freelance: '<rect x="14" y="24" width="36" height="24" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M24 24v-4a8 8 0 0116 0v4" fill="none" stroke="currentColor" stroke-width="2"/>',
  data: '<path d="M12 46V26M26 46V14M40 46V30M52 46V20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  datasci: '<circle cx="18" cy="40" r="4" fill="currentColor"/><circle cx="32" cy="24" r="4" fill="currentColor"/><circle cx="46" cy="34" r="4" fill="currentColor"/><path d="M18 40L32 24 46 34" stroke="currentColor" stroke-width="2" fill="none"/>',
  ai: '<circle cx="32" cy="32" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M32 6v10M32 48v10M6 32h10M48 32h10M13 13l7 7M44 44l7 7M51 13l-7 7M20 44l-7 7" stroke="currentColor" stroke-width="2"/>',
  helpdesk: '<circle cx="32" cy="22" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 52c0-10 8-16 18-16s18 6 18 16" fill="none" stroke="currentColor" stroke-width="2"/>',
  people: '<circle cx="32" cy="22" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 52c0-10 8-16 18-16s18 6 18 16" fill="none" stroke="currentColor" stroke-width="2"/>',
  desktop: '<rect x="10" y="12" width="44" height="28" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M26 48h12M32 40v8" stroke="currentColor" stroke-width="2"/>',
  devops: '<path d="M20 32a10 10 0 1110-10 10 10 0 01-10 10zm24 0a10 10 0 10-10-10 10 10 0 0010 10z" fill="none" stroke="currentColor" stroke-width="2"/>',
  linux: '<rect x="8" y="14" width="48" height="36" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 26l8 6-8 6M32 40h16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  m365: '<rect x="10" y="10" width="18" height="18" rx="2" fill="currentColor" opacity="0.9"/><rect x="36" y="10" width="18" height="18" rx="2" fill="currentColor" opacity="0.7"/><rect x="10" y="36" width="18" height="18" rx="2" fill="currentColor" opacity="0.7"/><rect x="36" y="36" width="18" height="18" rx="2" fill="currentColor" opacity="0.5"/>'
};

/* ========== PROGRAM DATA ========== */
const programsData = [
  { cat: 'it-support', thumb: 'itsupport', badge: 'Beginner to Intermediate', title: 'IT Support Certificate Program', desc: 'Build a career in IT Support with foundational skills, core technical knowledge, and professional development for aspiring IT support technicians.', tags: ['DNS', 'DHCP', 'Active Directory'], meta: '5 Courses · 479 Lessons' },
  { cat: 'cybersecurity', thumb: 'cyber', badge: 'Intermediate', title: 'Cybersecurity Analyst Certificate Program', desc: 'Gain essential skills and certifications for a career as a cybersecurity analyst.', tags: ['Security+701', 'Risk Management', 'Incident Response'], meta: '5 Courses · 408 Lessons' },
  { cat: 'networking', thumb: 'sysadmin', badge: 'Intermediate', title: 'Systems Engineer Certificate Program', desc: 'Develop practical skills in system administration, server management, and cloud services to excel in a systems engineer role.', tags: ['Cisco IOS', 'WinRM', 'Windows Server'], meta: '5 Courses · 599 Lessons' },
  { cat: 'cloud', thumb: 'azure', badge: 'Intermediate to Advanced', title: 'Azure Cloud Engineer Certificate Program', desc: 'Master the skills needed to manage and deploy robust Azure environments and achieve Azure Cloud Engineer certification.', tags: ['Microsoft Azure', 'Azure AD', 'Azure Policies'], meta: '2 Courses · 192 Lessons' },
  { cat: 'cloud', thumb: 'aws', badge: 'Intermediate to Advanced', title: 'AWS Cloud Engineer Certificate Program', desc: 'Master the skills needed for AWS Cloud architecture and management, gaining expertise in AWS services, operations, and DevOps tools.', tags: ['AWS', 'EC2', 'S3', 'IAM'], meta: '3 Courses · 445 Lessons' },
  { cat: 'networking', thumb: 'cisco', badge: 'Intermediate to Advanced', title: 'Cisco Network Engineer Certificate Program', desc: 'Gain practical skills and hands-on experience to excel as a Cisco Network Engineer, mastering networking concepts, configurations, and security protocols.', tags: ['CCNA', 'Routing', 'Switching'], meta: '4 Courses · 520 Lessons' },
  { cat: 'individual', thumb: 'freelance', badge: 'Beginner to Intermediate', title: 'Become a Freelancer | Skills-to-Income Program', desc: 'This program provides comprehensive training to help you start and grow a successful freelance business.', tags: ['Freelancing', 'Business', 'Marketing'], meta: '3 Courses · 180 Lessons' },
  { cat: 'data', thumb: 'data', badge: 'Beginner to Intermediate', title: 'Data Analytics Certificate Program', desc: 'Transform Data into Insights with Power BI. Learn to harness the power of Microsoft Power BI to convert raw data into actionable insights and build interactive dashboards.', tags: ['Power BI', 'Excel', 'SQL'], meta: '4 Courses · 310 Lessons', externalUrl: 'https://www.jobskillshare.org/certificate-program/data-analytics-certificate-program/' },
  { cat: 'data', thumb: 'datasci', badge: 'Beginner to Intermediate', title: 'Data Scientist Certificate Program', desc: 'Start your journey in data science by mastering Python programming, data manipulation, and foundational data science concepts.', tags: ['Python', 'Pandas', 'Statistics'], meta: '5 Courses · 425 Lessons', externalUrl: 'https://www.jobskillshare.org/certificate-program/data-science-certificate-program/' },
  { cat: 'ai', thumb: 'ai', badge: 'Intermediate to Advanced', title: 'AI Engineering Certificate Program', desc: 'Master Python programming and foundational AI engineering skills in this hands-on certificate program, designed to equip you for automation and data-driven roles.', tags: ['Python', 'AI', 'Machine Learning'], meta: '4 Courses · 380 Lessons' },
  { cat: 'it-support', thumb: 'helpdesk', badge: 'Beginner to Intermediate', title: 'Working as an IT Support Technician | Free Program', desc: 'Build a career in IT Support with foundational skills, core technical knowledge, and professional development for aspiring IT support technicians.', tags: ['Helpdesk', 'Troubleshooting', 'Customer Service'], meta: '3 Courses · 210 Lessons' }
];

/* ========== COURSE DATA ========== */
const coursesData = [
  { title: 'Modern IT Support Training: Part 1 | A+ (220-1102)', points: ['Setting up workstations', 'Software installation', 'Network connectivity'], duration: '35 hours 54 min', lessons: 310, thumb: 'itsupport', isNew: true, isFree: true, url: 'https://www.jobskillshare.org/course/it-support-fundamentals/' },
  { title: 'Modern IT Support Training: Part 2 | A+ (220-1101)', points: ['Basic networking', 'Troubleshooting', 'Understanding computer components'], duration: '12 hours 0 min', lessons: 55, thumb: 'itsupport', isNew: true, isFree: true, url: 'https://www.jobskillshare.org/course/it-support-hardware-essentials/' },
  { title: 'IT Support: Active Directory and Tech Skills', points: ['Active Directory management', 'User and group configuration', 'Group policy implementation'], duration: '13 hours 0 min', lessons: 119, thumb: 'itsupport', isNew: false, isFree: true, url: 'https://www.jobskillshare.org/course/help-desk-technical-skills/' },
  { title: 'IT Support: People Skills for IT Professionals', points: ['Professional communication', 'Listening skills', 'Conflict resolution'], duration: '5 hours 0 min', lessons: 24, thumb: 'people', isNew: false, isFree: true, url: 'https://www.jobskillshare.org/course/help-desk-soft-skills-v1-0/' },
  { title: 'IT Support Resume, Applying for Jobs and Communities', points: ['Resume Building', 'Job Search Strategies', 'Interview Preparation'], duration: '6 hours 0 min', lessons: 20, thumb: 'helpdesk', isNew: false, isFree: true, url: 'https://www.jobskillshare.org/course/it-support-resume-communities/' },
  { title: 'Advance IT Support | Modern Desktop Administrator', points: ['Installing Windows 10', 'Upgrading to Windows 10', 'Configuring Windows updates'], duration: '25 hours 0 min', lessons: 490, thumb: 'desktop', isNew: false, isFree: true, url: 'https://www.jobskillshare.org/course/md-100-practice-lab-lab-video-course/' },
  { title: 'AI for IT Professionals', points: ['AI fundamentals for IT', 'Automation workflows', 'AI-assisted troubleshooting'], duration: '8 hours 15 min', lessons: 98, thumb: 'ai', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/ai-for-it-professionals-knowledge-sharing/' },
  { title: 'AWS Cloud Administrator', points: ['Core AWS services', 'Cloud infrastructure setup', 'Monitoring and cost control'], duration: '10 hours 45 min', lessons: 220, thumb: 'aws', isNew: true, isFree: false, url: 'https://www.jobskillshare.org/course/aws-cloud-practitioner/' },
  { title: 'AWS DevOps Engineer Certificate', points: ['CI/CD pipeline design', 'Infrastructure as code', 'Deployment automation'], duration: '22 hours 0 min', lessons: 265, thumb: 'devops', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/aws-devops-engineer-certification/' },
  { title: 'Azure DevOps: Real-World Case Studies', points: ['Enterprise DevOps workflows', 'Release management', 'Team collaboration boards'], duration: '15 hours 30 min', lessons: 185, thumb: 'azure', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/azure-devops-real-world-case-studies/' },
  { title: 'Cisco CCNA (200-301) Networking Skills', points: ['Routing and switching', 'Network security basics', 'CCNA exam preparation'], duration: '28 hours 0 min', lessons: 340, thumb: 'ccna', isNew: true, isFree: false, url: 'https://www.jobskillshare.org/course/cisco-ccna-200-301-networking-skills/' },
  { title: 'Cisco Core Networking | Packet Tracer', points: ['Core networking concepts', 'Hands-on Packet Tracer labs', 'Device configuration'], duration: '20 hours 15 min', lessons: 245, thumb: 'cisco', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/cisco-networking-knowledge-with-packet-tracer/' },
  { title: 'Cloud Administrator | Basics', points: ['Cloud platform fundamentals', 'Resource provisioning', 'Basic administration tasks'], duration: '10 hours 0 min', lessons: 120, thumb: 'azure', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/cloud-fundamentals-for-it-professionals-v1-0/' },
  { title: 'CompTIA Linux+ (XK0-005)', points: ['Linux administration', 'Shell scripting basics', 'Linux+ exam preparation'], duration: '16 hours 30 min', lessons: 195, thumb: 'linux', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/comptia-linux-xk0-005/' },
  { title: 'CompTIA Security+ Training (SY0-701) Part 1', points: ['Core security concepts', 'Threats and vulnerabilities', 'Risk management basics'], duration: '14 hours 0 min', lessons: 170, thumb: 'sec', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/comptia-security-sy0-701-training/' },
  { title: 'CompTIA Security+ Training (SY0-701) Part 2', points: ['Advanced security topics', 'Incident response', 'Security+ exam preparation'], duration: '15 hours 45 min', lessons: 385, thumb: 'sec', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/comptia-security-sy0-701-part-2/' },
  { title: 'Cybersecurity Technical Skills by an Expert', points: ['Advanced cybersecurity techniques', 'Real-world threat analysis', 'Expert-led best practices'], duration: '12 hours 0 min', lessons: 145, thumb: 'cyber', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/cyber-security-technical-training-fundamentals/' },
  { title: 'Freelancing - Sell Your Skills and Make Money Online', points: ['Building a freelance profile', 'Finding and pricing work', 'Client communication'], duration: '9 hours 30 min', lessons: 115, thumb: 'freelance', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/the-complete-freelance-playbook-advanced-edition/' },
  { title: 'Microsoft 365 for IT Professionals', points: ['Microsoft 365 administration', 'Environment optimization', 'User and license management'], duration: '14 hours 30 min', lessons: 175, thumb: 'm365', isNew: false, isFree: false, url: 'https://www.jobskillshare.org/course/microsoft-365-for-it-professionals/' }
];

/* ========== TESTIMONIALS DATA ========== */
const testimonials = [
  { initial: 'M', name: 'Marcus Reyes', role: 'IT Support Learner', image: marcusImg, videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', course: 'Modern IT Support Training: Part 1 (A+ 220-1102)', quote: '"This course provided a fantastic and practical foundation in IT and administrative concepts. The hands-on labs and tutorials were extremely helpful for building confidence."', rating: '5.0 rating', time: '2:14' },
  { initial: 'A', name: 'Aaliyah Chen', role: 'Cybersecurity Analyst Learner', image: aaliyahImg, videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', course: 'Cybersecurity Analyst Certificate Program', quote: '"The Security+ and incident response modules gave me real confidence walking into interviews. I finally understood how it all connects."', rating: '5.0 rating', time: '1:52' },
  { initial: 'K', name: 'Kunal Verma', role: 'Systems Engineer Learner', image: kunalImg, videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', course: 'Systems Engineer Certificate Program', quote: '"Guided labs on Cisco IOS and Windows Server made the difference. I went from theory to actually configuring real environments."', rating: '4.9 rating', time: '2:35' }
];

/* ========== FILTER PILLS ========== */
const filterPills = [
  { id: 'all', label: 'All Programs' },
  { id: 'it-support', label: 'IT Support' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'data', label: 'Data' },
  { id: 'ai', label: 'AI' },
  { id: 'networking', label: 'Systems & Networking' },
  { id: 'individual', label: 'Individual Courses' }
];

/* ========== ThumbIcon Component ========== */
const ThumbIcon = ({ type }) => (
  <svg viewBox="0 0 64 64" className="thumb__icon" dangerouslySetInnerHTML={{ __html: THUMB_ICONS[type] || THUMB_ICONS.itsupport }} />
);

/* ========== CheckIcon ========== */
const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

/* ========== CERTIFICATE PAGE ========== */
const Certificate = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [tIndex, setTIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const { openModal, showToast } = useModal();
  const coursesRef = useRef(null);

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    if (filterId === 'individual' && coursesRef.current) {
      const yOffset = -100;
      const y = coursesRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const location = useLocation();
  const navigate = useNavigate();
  const navType = useNavigationType();

  useEffect(() => {
    // On back/forward navigation, let the browser restore scroll position
    if (navType === 'POP') return;

    const hash = location.hash;
    if (hash) {
      setTimeout(() => {
        const targetId = hash.replace('#', '');
        const el = document.getElementById(targetId);
        if (el) {
          const yOffset = -110;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location.pathname, location.hash, navType]);
  const handleOpenModal = (e) => {
    e.preventDefault();
    openModal('referral');
  };

  const handleProgramClick = (prog) => (e) => {
    e.preventDefault();
    if (prog.externalUrl) {
      window.open(prog.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const t = prog.title ? prog.title.toLowerCase() : '';
    if (t.includes('cyber')) {
      navigate('/program/cybersecurity');
    } else if (t.includes('aws')) {
      navigate('/program/aws-cloud');
    } else if (t.includes('cisco')) {
      navigate('/program/cisco-network');
    } else if (t.includes('freelance')) {
      navigate('/program/freelance');
    } else if (t.includes('ai')) {
      navigate('/program/ai-engineering');
    } else if (t.includes('systems') || t.includes('sysadmin')) {
      navigate('/program/systems-engineer');
    } else if (t.includes('azure') || t.includes('cloud')) {
      navigate('/program/azure-cloud');
    } else {
      navigate('/program/it-support');
    }
  };

  // Filtered programs
  const filteredPrograms = activeFilter === 'all' || activeFilter === 'individual'
    ? programsData
    : programsData.filter(p => p.cat === activeFilter);

  // Filtered courses
  const filteredCourses = searchQuery
    ? coursesData.filter(c =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.points.join(' ').toLowerCase().includes(searchQuery.toLowerCase())
      )
    : coursesData;

  // Testimonial navigation
  const t = testimonials[tIndex];
  const handlePrev = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setTIndex((tIndex - 1 + testimonials.length) % testimonials.length);
  };
  const handleNext = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setTIndex((tIndex + 1) % testimonials.length);
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
      showToast('Video paused');
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        showToast(`Playing testimonial: ${t.name}`);
      }).catch(err => {
        console.error("Video failed to play:", err);
      });
    }
  };

  return (
    <div className="cert-page">
      {/* ================= HERO ================= */}
      <section className="cert-hero-wrap container">
        <div className="cert-hero">
          <div className="cert-hero__content">
            <h1>IT Certificate Programs and Courses <br className="br-desktop" />for Job-Ready Skills</h1>
            <p className="cert-hero__sub">your next practical IT skill.</p>
            <div className="cert-pills">
              {filterPills.map(pill => (
                <button
                  key={pill.id}
                  className={`cert-pill ${activeFilter === pill.id ? 'cert-pill--active' : ''}`}
                  onClick={() => handleFilterClick(pill.id)}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>
          <div className="cert-hero__stats">
            <div className="cert-stat-card">
              <span className="cert-stat-card__num">11</span>
              <span className="cert-stat-card__label">Certificate Programs</span>
            </div>
            <div className="cert-stat-card">
              <span className="cert-stat-card__num">28+</span>
              <span className="cert-stat-card__label">Courses</span>
            </div>
            <div className="cert-stat-card">
              <span className="cert-stat-card__num">2,844</span>
              <span className="cert-stat-card__label">Lessons</span>
            </div>
            <div className="cert-stat-card">
              <span className="cert-stat-card__num">534+</span>
              <span className="cert-stat-card__label">Videos</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CERTIFICATE PROGRAMS ================= */}
      <section className="cert-section container" id="programs">
        <div className="cert-section__head">
          <h2>Certificate Programs</h2>
          <p className="cert-section__desc">Follow a recommended Course sequence built around a practical technology career direction.</p>
        </div>
        <div className="cert-grid cert-grid--3">
          {filteredPrograms.map((prog, idx) => {
            const coverImg = getCoverImage(prog.thumb, prog.title);
            return (
              <article className="cert-card" key={idx} onClick={handleProgramClick(prog)} style={{ cursor: 'pointer' }}>
                <div className={`cert-card__thumb cert-thumb--${prog.thumb}`}>
                  <img src={coverImg} alt={prog.title} className="cert-cover-img" />
                  <span className="cert-badge">{prog.badge}</span>
                </div>
                <div className="cert-card__body">
                  <h3>{prog.title}</h3>
                  <p>{prog.desc}</p>
                  <div className="cert-tags">
                    {prog.tags.map((tag, i) => (
                      <span className="cert-tag" key={i}>{tag}</span>
                    ))}
                  </div>
                  <div className="cert-card__foot">
                    <span className="cert-meta">{prog.meta}</span>
                    <a href="/program" className="cert-link-arrow" onClick={handleProgramClick(prog)}>Explore Program →</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="cert-section cert-testimonials-section container">
        <div className="cert-testimonial__top">
          <div>
            <span className="cert-eyebrow">LEARNER EXPERIENCES</span>
            <h2>What learners say</h2>
          </div>
          <div className="cert-rating">
            <span className="cert-rating__num">4.8</span>
            <span className="cert-rating__star" aria-hidden="true">★</span>
            <span className="cert-rating__sub">from 403 Course ratings</span>
          </div>
        </div>

        <div className="cert-testimonial">
          <div className="cert-testimonial__video" onClick={togglePlay} style={{ cursor: 'pointer' }}>
            <div className="cert-video-thumb" style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
              {isPlaying ? (
                <video
                  ref={videoRef}
                  src={t.videoUrl}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', position: 'absolute', inset: 0 }}
                  controls
                  autoPlay
                  onEnded={() => setIsPlaying(false)}
                />
              ) : (
                <>
                  {t.image && <img src={t.image} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />}
                  <div className="overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 1 }}></div>
                  <button className="cert-play-btn" aria-label="Play testimonial video" style={{ zIndex: 2 }}>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="white"><path d="M8 5v14l11-7z" /></svg>
                  </button>
                  <span className="cert-video-tag" style={{ zIndex: 2 }}>STUDENT TESTIMONIAL</span>
                  <span className="cert-video-name" style={{ zIndex: 2 }}>{t.name}</span>
                  <span className="cert-video-time" style={{ zIndex: 2 }}>{t.time}</span>
                  <video
                    ref={videoRef}
                    src={t.videoUrl}
                    style={{ display: 'none' }}
                  />
                </>
              )}
            </div>
          </div>

          <div className="cert-testimonial__content">
            <div className="cert-stars">★★★★★ <span className="cert-stars__num">{t.rating}</span></div>
            <blockquote className="cert-blockquote">{t.quote}</blockquote>
            <div className="cert-testimonial__author">
              <span className="cert-avatar">{t.initial}</span>
              <div>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
                <span className="cert-course-ref">{t.course}</span>
              </div>
            </div>
            <div className="cert-testimonial__nav">
              <span>{tIndex + 1}/{testimonials.length}</span>
              <button onClick={handlePrev} aria-label="Previous testimonial">←</button>
              <button onClick={handleNext} aria-label="Next testimonial">→</button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INDIVIDUAL COURSES ================= */}
      <section className="cert-section container" id="courses" ref={coursesRef}>
        <h2>Browse Individual IT Courses</h2>

        <div className="cert-search-bar">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Search for a course, skill, or technology"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="cert-grid cert-grid--3">
          {filteredCourses.map((course, idx) => {
            const coverImg = getCoverImage(course.thumb, course.title);
            return (
              <article className="cert-card cert-course-card" key={idx}>
                <div className={`cert-card__thumb cert-thumb--${course.thumb}`}>
                  <img src={coverImg} alt={course.title} className="cert-cover-img" />
                </div>
                <div className="cert-course-card__body">
                  <div className="cert-course-card__top">
                    <button className="cert-course-play" aria-label="Play course preview">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    </button>
                    <div className="cert-course-badges">
                      {course.isFree && <span className="cert-course-badge cert-course-badge--free">Free Course</span>}
                      {course.isNew && <span className="cert-course-badge cert-course-badge--newver">New version</span>}
                    </div>
                  </div>
                  <h3>{course.title}</h3>
                  <ul className="cert-course-checklist">
                    {course.points.map((p, i) => (
                      <li key={i}><CheckIcon />{p}</li>
                    ))}
                  </ul>
                  <div className="cert-course-card__meta">{course.duration} · {course.lessons} Lessons</div>
                  <a href={course.url} className="btn cert-btn--course">
                    {course.isFree ? 'Watch Free Course' : 'View Course Details'} →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= MEMBERSHIP BANNER ================= */}
      <section className="container">
        <div className="cert-membership">
          <h2>Build practical skills with a guided membership</h2>
          <p>Get unlimited access to all Certificate Programs, Courses, and hands-on Practice Labs.</p>
          <a href="#" className="btn cert-btn--white" onClick={handleOpenModal}>Explore Membership</a>
        </div>
      </section>
    </div>
  );
};

export default Certificate;
