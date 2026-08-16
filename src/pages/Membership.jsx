import React, { useState, useEffect } from 'react';
import { useModal } from '../context/ModalContext';
import '../styles/membership2.css';

const Membership = () => {
  const { openModal, openFaqModal, showToast } = useModal();
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' or 'yearly'
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  const faqs = [
    {
      q: 'Can I cancel my membership anytime?',
      a: 'Yes! Membership is billed monthly or yearly with no long-term contract. You can cancel from your account settings at any time with one click, and retain full access until the end of your billing period.'
    },
    {
      q: 'Do I get verified completion certificates?',
      a: 'Yes. Every certificate program includes a project-based certificate you earn upon completing the required courses and hands-on projects. You can share certificates directly on LinkedIn or your resume.'
    },
    {
      q: 'Can I switch between Certificate Programs?',
      a: 'Absolutely. Premium membership gives you unlimited access to all Certificate Programs simultaneously—IT Support, Cybersecurity, Systems Engineer, Azure Cloud, AWS, Cisco, and AI Engineering.'
    },
    {
      q: 'Is there a free plan available?',
      a: 'Yes! Our Free plan provides 3 months of access to selected foundational courses so you can explore the platform before committing to Premium.'
    },
    {
      q: 'What if I need technical assistance or mentor help?',
      a: 'You receive instant assistance through our integrated AI Tutor during lessons, plus access to our active 60,000+ member Discord community and dedicated helpdesk.'
    }
  ];

  return (
    <div className="membership2-page">
      {/* GUEST MEMBER HEADER BANNER */}
      <div style={{ background: '#0F172A', color: '#94A3B8', padding: '10px 24px', textAlign: 'center', fontSize: '13.5px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <span>Already have a JobSkillShare account? </span>
        <button
          onClick={() => openModal('referral')}
          style={{ background: 'none', border: 'none', color: '#60A5FA', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
        >
          Log in here to view your member dashboard &rarr;
        </button>
      </div>

      {/* HERO SECTION */}
      <section style={{ background: 'linear-gradient(135deg, #0a1729 0%, #123058 100%)', color: '#fff', textAlign: 'center', padding: '80px 24px 64px' }}>
        <div className="container" style={{ maxWidth: '960px', margin: '0 auto' }}>
          <span className="eyebrow on-dark" style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#60A5FA', padding: '4px 14px', borderRadius: '20px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase' }}>
            PREMIUM MEMBERSHIP PLANS
          </span>
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, marginTop: '16px', letterSpacing: '-1px', lineHeight: 1.2 }}>
            Accelerate Your IT Career with Unlimited Access
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#cbd5e1', maxWidth: '680px', margin: '16px auto 36px', lineHeight: 1.6 }}>
            Unlock every Certificate Program, 100+ focused IT courses, hands-on practice labs, and dedicated career guidance.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn btn-blue"
              style={{ padding: '14px 32px', fontSize: '15px', fontWeight: 700, borderRadius: '8px' }}
              onClick={(e) => handleScrollTo(e, '#pricing')}
            >
              View Membership Plans ↓
            </button>
            <button
              className="btn btn-outline-white"
              style={{ padding: '14px 28px', fontSize: '15px', fontWeight: 700, borderRadius: '8px', border: '1px solid rgba(255,255,255,0.3)', color: '#fff', background: 'transparent' }}
              onClick={(e) => handleScrollTo(e, '#benefits')}
            >
              Explore All Features
            </button>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED / BENEFITS */}
      <section id="benefits" style={{ padding: '70px 24px', background: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px' }}>
            <span style={{ color: '#2563eb', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              WHAT'S INCLUDED
            </span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
              Everything you need to get job-ready
            </h2>
            <p style={{ color: '#64748b', fontSize: '15px', marginTop: '10px' }}>
              Combining structured theory, real-world practice, industry certificates, and community support.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {[
              { icon: '🎓', title: 'All Certificate Programs', desc: 'Full access to roadmaps across IT Support, Cybersecurity, Systems Engineer, Azure Cloud, AWS, Cisco, and AI Engineering.' },
              { icon: '⚗️', title: 'Hands-On Practice Labs', desc: 'Gain real workplace experience configuring Active Directory, Windows Server, Cisco CLI routers, and Azure Cloud resources.' },
              { icon: '✦', title: 'AI Lesson Tutor', desc: 'Ask lesson-grounded technical questions 24/7 and get instant step-by-step guidance while studying.' },
              { icon: '📜', title: 'Verified Certificates', desc: 'Earn verifiable completion certificates for every program to showcase on your LinkedIn profile and resume.' },
              { icon: '💬', title: '60,000+ Discord Community', desc: 'Connect with mentors, ask technical questions, and share study tips with learners worldwide.' },
              { icon: '💼', title: 'Career & Resume Guidance', desc: 'Access real-world resume templates, job application strategies, and practical interview prep resources.' }
            ].map((b, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '14px', padding: '28px', boxShadow: '0 4px 12px rgba(15,23,42,0.03)' }}>
                <div style={{ fontSize: '32px', marginBottom: '14px' }}>{b.icon}</div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>{b.title}</h3>
                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6 }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section id="pricing" style={{ padding: '70px 24px', background: '#fff' }}>
        <div className="container" style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }}>
            <span style={{ color: '#2563eb', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              SIMPLE PRICING
            </span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
              Choose the plan that fits your goal
            </h2>
            <p style={{ color: '#64748b', fontSize: '15px', marginTop: '10px' }}>
              No hidden fees. Cancel anytime directly from your dashboard.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', alignItems: 'stretch' }}>
            {/* FREE PLAN */}
            <div style={{ border: '1.5px solid #e2e8f0', borderRadius: '18px', padding: '36px 30px', display: 'flex', flexDirection: 'column', background: '#ffffff', boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)', transition: 'all 0.25s ease' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px' }}>FREE ACCESS</div>
              <h3 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginTop: '10px' }}>$0 <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 500 }}>/ 3 months</span></h3>
              <p style={{ color: '#64748b', fontSize: '14px', marginTop: '8px', lineHeight: 1.5, minHeight: '42px' }}>
                Ideal for testing out foundational IT courses before upgrading.
              </p>
              
              <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: '20px 0' }} />

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> 3 months platform access</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> Selected intro IT courses</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> Basic practice tasks</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> Community forum access</li>
              </ul>

              <div style={{ flex: 1, minHeight: '28px' }} />

              <button
                onClick={() => openModal('referral')}
                style={{ background: '#fff', border: '2px solid #2563eb', color: '#2563eb', fontWeight: 700, padding: '14px 20px', borderRadius: '10px', width: '100%', cursor: 'pointer', fontSize: '15px', transition: 'all 0.2s ease' }}
              >
                Create Free Account →
              </button>
            </div>

            {/* PREMIUM MONTHLY */}
            <div style={{ border: '2.5px solid #2563eb', borderRadius: '18px', padding: '36px 30px', display: 'flex', flexDirection: 'column', background: '#ffffff', boxShadow: '0 12px 36px rgba(37, 99, 235, 0.12)', position: 'relative', transition: 'all 0.25s ease' }}>
              <div style={{ position: 'absolute', top: '-14px', right: '24px', background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#fff', padding: '5px 14px', borderRadius: '20px', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', boxShadow: '0 4px 10px rgba(37, 99, 235, 0.3)' }}>
                MOST POPULAR
              </div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.6px' }}>PREMIUM MONTHLY</div>
              <h3 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginTop: '10px' }}>$50 <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 500 }}>/ month</span></h3>
              <p style={{ color: '#64748b', fontSize: '14px', marginTop: '8px', lineHeight: 1.5, minHeight: '42px' }}>
                Full unlimited access for active learners building job-ready skills.
              </p>

              <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9', margin: '20px 0' }} />

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> <strong>All 11+ Certificate Programs</strong></li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> <strong>All 100+ IT Courses</strong></li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> Hands-On Practice Labs</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> AI Lesson Tutor 24/7</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> Verified Certificates of Completion</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#2563eb', fontWeight: 800 }}>✓</span> 60,000+ Discord Member Access</li>
              </ul>

              <div style={{ flex: 1, minHeight: '28px' }} />

              <button
                onClick={() => openModal('referral')}
                style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', border: 'none', color: '#fff', fontWeight: 700, padding: '14px 20px', borderRadius: '10px', width: '100%', cursor: 'pointer', fontSize: '15px', boxShadow: '0 6px 20px rgba(37, 99, 235, 0.35)', transition: 'all 0.2s ease' }}
              >
                Get Premium Monthly →
              </button>
            </div>

            {/* PREMIUM YEARLY */}
            <div style={{ border: '2.5px solid #f59e0b', borderRadius: '18px', padding: '36px 30px', display: 'flex', flexDirection: 'column', background: 'linear-gradient(180deg, #fffbeb 0%, #ffffff 100%)', boxShadow: '0 12px 36px rgba(245, 158, 11, 0.14)', position: 'relative', transition: 'all 0.25s ease' }}>
              <div style={{ position: 'absolute', top: '-14px', right: '24px', background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff', padding: '5px 14px', borderRadius: '20px', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', boxShadow: '0 4px 10px rgba(245, 158, 11, 0.3)' }}>
                BEST VALUE
              </div>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.6px' }}>PREMIUM YEARLY</div>
              <h3 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginTop: '10px' }}>$349 <span style={{ fontSize: '14px', color: '#64748b', fontWeight: 500 }}>/ year</span></h3>
              <div style={{ display: 'inline-block', background: '#fef3c7', color: '#92400e', fontSize: '12px', fontWeight: 800, padding: '3px 10px', borderRadius: '12px', marginTop: '4px', alignSelf: 'flex-start' }}>
                Save $251 / year!
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid #fef3c7', margin: '20px 0' }} />

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#d97706', fontWeight: 800 }}>✓</span> <strong>Everything in Premium Monthly</strong></li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#d97706', fontWeight: 800 }}>✓</span> <strong>2 Months FREE Savings</strong></li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#d97706', fontWeight: 800 }}>✓</span> Priority Support &amp; Mentorship</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ color: '#d97706', fontWeight: 800 }}>✓</span> Offline Certificate Downloads</li>
              </ul>

              <div style={{ flex: 1, minHeight: '28px' }} />

              <button
                onClick={() => openModal('referral')}
                style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', border: 'none', color: '#fff', fontWeight: 700, padding: '14px 20px', borderRadius: '10px', width: '100%', cursor: 'pointer', fontSize: '15px', boxShadow: '0 6px 20px rgba(245, 158, 11, 0.35)', transition: 'all 0.2s ease' }}
              >
                Get Premium Yearly →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section style={{ padding: '70px 24px', background: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ color: '#2563eb', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase' }}>FAQ</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>Frequently Asked Questions</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {faqs.map((item, idx) => (
              <div
                key={idx}
                onClick={() => toggleFaq(idx)}
                style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, color: '#0f172a', fontSize: '15px' }}>
                  <span>{item.q}</span>
                  <span style={{ color: '#2563eb', fontSize: '18px' }}>{activeFaq === idx ? '−' : '+'}</span>
                </div>
                {activeFaq === idx && (
                  <p style={{ marginTop: '12px', color: '#475569', fontSize: '14px', lineHeight: 1.6, borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                    {item.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Membership;
