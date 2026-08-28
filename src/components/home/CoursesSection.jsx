import React from 'react';
import { useNavigate } from 'react-router-dom';
import CourseCard from '../cards/CourseCard';

const CoursesSection = () => {
  const navigate = useNavigate();

  const coursesData = [
    {
      title: 'Modern IT Support Training: Part 1 | A+ (220-1102)',
      topics: ['Setting up workstations', 'Software installation', 'Network connectivity'],
      meta: '35 hours 54 min · 310 Lessons',
      badges: [
        { text: 'Free Course', type: 'free' },
        { text: 'New version', type: 'new' }
      ],
      thumb: 'itsupport',
      url: 'https://www.jobskillshare.org/course/it-support-fundamentals/'
    },
    {
      title: 'Modern IT Support Training: Part 2 | A+ (220-1101)',
      topics: ['Basic networking', 'Troubleshooting', 'Understanding computer components'],
      meta: '12 hours 0 min · 55 Lessons',
      badges: [
        { text: 'Free Course', type: 'free' },
        { text: 'New version', type: 'new' }
      ],
      thumb: 'itsupport',
      url: 'https://www.jobskillshare.org/course/it-support-hardware-essentials/'
    },
    {
      title: 'IT Support: Active Directory and Tech Skills',
      topics: ['Active Directory management', 'User and group configuration', 'Group policy implementation'],
      meta: '13 hours 0 min · 119 Lessons',
      badges: [{ text: 'Free Course', type: 'free' }],
      thumb: 'itsupport',
      url: 'https://www.jobskillshare.org/course/help-desk-technical-skills/'
    },
    {
      title: 'IT Support: People Skills for IT Professionals',
      topics: ['Professional communication', 'Listening skills', 'Conflict resolution'],
      meta: '5 hours 0 min · 24 Lessons',
      badges: [{ text: 'Free Course', type: 'free' }],
      thumb: 'people',
      url: 'https://www.jobskillshare.org/course/help-desk-soft-skills-v1-0/'
    },
    {
      title: 'IT Support Resume, Applying for Jobs and Communities',
      topics: ['Resume Building', 'Job Search Strategies', 'Interview Preparation'],
      meta: '6 hours 0 min · 20 Lessons',
      badges: [{ text: 'Free Course', type: 'free' }],
      thumb: 'helpdesk',
      url: 'https://www.jobskillshare.org/course/it-support-resume-communities/'
    },
    {
      title: 'Advance IT Support | Modern Desktop Administrator',
      topics: ['Installing Windows 10', 'Upgrading to Windows 10', 'Configuring Windows updates'],
      meta: '25 hours 0 min · 490 Lessons',
      badges: [{ text: 'Free Course', type: 'free' }],
      thumb: 'desktop',
      url: 'https://www.jobskillshare.org/course/md-100-practice-lab-lab-video-course/'
    }
  ];

  return (
    <section className="section" id="courses">
      <div className="section-head">
        <div>
          <span className="eyebrow eyebrow-blue">Focused Skill Training</span>
          <h2>Explore individual IT Courses</h2>
        </div>
        <div className="desc">
          Choose a focused Course when you want to strengthen one technology or workplace skill.
        </div>
      </div>

      <div className="courses-grid">
        {coursesData.map((course, idx) => (
          <CourseCard key={idx} {...course} />
        ))}
      </div>

      <div className="center-btn-wrap">
        <button
          className="btn btn-blue"
          style={{ padding: '11px 22px' }}
          onClick={() => navigate('/certificate#courses')}
        >
          View All Individual Courses →
        </button>
      </div>
    </section>
  );
};

export default CoursesSection;
