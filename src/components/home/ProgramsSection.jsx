import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProgramCard from '../cards/ProgramCard';
import { useModal } from '../../context/ModalContext';

const ProgramsSection = () => {
  const navigate = useNavigate();
  const { openModal, showToast } = useModal();

  const programsData = [
    {
      title: 'IT Support Certificate Program',
      desc: 'Build practical skills across DNS, DHCP, Active Directory through a guided sequence of 5 Courses.',
      level: 'BEGINNER TO INTERMEDIATE',
      tags: ['DNS', 'DHCP', 'Active Directory'],
      meta: '5 Courses · 419 Lessons',
      isPopular: true,
      badgeText: 'MOST POPULAR',
      targetUrl: '/program/it-support'
    },
    {
      title: 'Cybersecurity Analyst Certificate Program',
      desc: 'Build practical cybersecurity skills in Security+ 701, Risk Management, Incident Response through a guided sequence of 5 Courses.',
      level: 'INTERMEDIATE',
      tags: ['Security+ 701', 'Risk Management', 'Incident Response'],
      meta: '5 Courses · 408 Lessons',
      isPopular: true,
      badgeText: 'MOST POPULAR',
      targetUrl: '/program/cybersecurity'
    },
    {
      title: 'Systems Engineer Certificate Program',
      desc: 'Build practical skills across Cisco IOS, Wireshark, Windows Server through a guided sequence of 5 Courses.',
      level: 'INTERMEDIATE',
      tags: ['Cisco IOS', 'Wireshark', 'Windows Server'],
      meta: '5 Courses · 589 Lessons',
      isPopular: false,
      badgeText: null,
      targetUrl: '/program/systems-engineer'
    },
    {
      title: 'Azure Cloud Engineer Certificate Program',
      desc: 'Build practical skills across Microsoft Azure, Azure Active Directory, Azure Policies through a guided sequence of 2 Courses.',
      level: 'INTERMEDIATE TO ADVANCED',
      tags: ['Microsoft Azure', 'Azure Active Directory', 'Azure Policies'],
      meta: '2 Courses · 292 Lessons',
      isPopular: false,
      badgeText: null,
      targetUrl: '/program/azure-cloud'
    }
  ];

  return (
    <section className="section" id="programs">
      <div className="section-head">
        <div>
          <span className="eyebrow eyebrow-blue">GUIDED CAREER PATHS</span>
          <h2>Choose your Certificate Program</h2>
        </div>
        <div className="desc">
          Follow a recommended Course sequence built around a practical technology career direction.
        </div>
      </div>

      <div className="programs-grid">
        {programsData.map((prog, idx) => (
          <ProgramCard key={idx} {...prog} />
        ))}
      </div>

      <div className="center-btn-wrap">
        <button
          className="btn btn-blue"
          style={{ padding: '11px 22px' }}
          onClick={() => navigate('/certificate#programs')}
        >
          View All Certificate Programs →
        </button>
      </div>

      <div className="community-card" id="community">
        <div className="community-left">
          <span className="eyebrow eyebrow-blue">Community</span>
          <h3>Join the JobSkillShare Discord Community</h3>
          <p>
            Ask questions, follow announcements, and learn alongside other members building practical IT skills.
          </p>
          <a
            href="https://www.jobskillshare.org/discord/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-blue"
            style={{ textDecoration: 'none' }}
          >
            💬 Join Discord Community
          </a>
        </div>

        <div className="community-right">
          <div className="dc-icon">💬</div>
          <div className="count">100</div>
          <div className="sub">MEMBERS ONLINE NOW</div>
          <div className="avatar-stack">
            <span>M</span>
            <span>A</span>
            <span>K</span>
            <span>H</span>
            <span className="plus">+</span>
          </div>
          <div className="sub" style={{ marginTop: '6px' }}>
            +60,000 learners
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
