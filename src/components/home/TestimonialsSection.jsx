import React, { useState } from 'react';
import { useModal } from '../../context/ModalContext';
import marcusImg from '../../assets/images/student_marcus.jpg';
import aaliyahImg from '../../assets/images/student_aaliyah.jpg';
import kunalImg from '../../assets/images/student_kunal.jpg';

const TestimonialsSection = () => {
  const [currentTesti, setCurrentTesti] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const { showToast } = useModal();

  const testimonials = [
    {
      name: 'Marcus Reyes',
      role: 'IT Support Learner',
      image: marcusImg,
      course: 'Modern IT Support Training: Part 1 | A+ (220-1102)',
      rating: '5.0 rating',
      duration: '2:14',
      quote:
        '"This course provided a fantastic and practical foundation in IT and administrative concepts. The hands-on labs and tutorials were extremely helpful for building confidence."'
    },
    {
      name: 'Aaliyah Chen',
      role: 'Cybersecurity Analyst Learner',
      image: aaliyahImg,
      course: 'Cybersecurity Analyst Certificate Program',
      rating: '5.0 rating',
      duration: '1:52',
      quote:
        '"The Security+ and incident response modules gave me real confidence walking into interviews. I finally understood how it all connects."'
    },
    {
      name: 'Kunal Verma',
      role: 'Systems Engineer Learner',
      image: kunalImg,
      course: 'Systems Engineer Certificate Program',
      rating: '4.9 rating',
      duration: '2:35',
      quote:
        '"Guided labs on Cisco IOS and Windows Server made the difference. I went from theory to actually configuring real environments."'
    }
  ];

  const handlePrev = () => {
    setOpacity(0);
    setTimeout(() => {
      setCurrentTesti((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setOpacity(1);
    }, 150);
  };

  const handleNext = () => {
    setOpacity(0);
    setTimeout(() => {
      setCurrentTesti((prev) => (prev + 1) % testimonials.length);
      setOpacity(1);
    }, 150);
  };

  const current = testimonials[currentTesti];

  return (
    <section className="section" id="testimonials">
      <div className="testimonials-head">
        <div>
          <span className="eyebrow eyebrow-blue">Learner Experiences</span>
          <h2>What learners say</h2>
        </div>
        <div className="testi-rating">
          <span className="stars">★★★★★</span> 4.8 from 403 Course ratings
        </div>
      </div>

      <div className="testi-grid">
        <div
          className="testi-video"
          onClick={() => showToast(`Playing testimonial: ${current.name}`)}
        >
          {current.image && <img src={current.image} alt={current.name} />}
          <div className="overlay"></div>
          <span className="testi-tag">Student Testimonial</span>
          <div className="play-circle">▶</div>
          <div className="testi-name-box">
            <div className="name">{current.name}</div>
            <div className="role">{current.role}</div>
          </div>
          <div className="testi-duration">{current.duration}</div>
        </div>

        <div className="testi-quote-card" style={{ opacity: opacity, transition: 'opacity .2s ease' }}>
          <div>
            <div className="stars-row">★★★★★</div>
            <div className="rating-line">{current.rating}</div>
            <p className="quote">{current.quote}</p>
            <div className="testi-author">
              <div className="testi-avatar">{current.name.charAt(0)}</div>
              <div>
                <h6>{current.name}</h6>
                <div className="role2">
                  {current.role}
                  <br />
                  {current.course}
                </div>
              </div>
            </div>
          </div>

          <div className="testi-progress-row">
            <div className="testi-progress">
              <span
                style={{
                  width: `${Math.round(((currentTesti + 1) / testimonials.length) * 100)}%`
                }}
              ></span>
            </div>
            <div className="testi-counter">
              {currentTesti + 1}/{testimonials.length}
            </div>
            <div className="testi-arrows">
              <button
                className="testi-arrow"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
              >
                ←
              </button>
              <button
                className="testi-arrow"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
