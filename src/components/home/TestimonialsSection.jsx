import React, { useState, useRef } from 'react';
import { useModal } from '../../context/ModalContext';
import marcusImg from '../../assets/images/student_marcus.jpg';
import aaliyahImg from '../../assets/images/student_aaliyah.jpg';
import kunalImg from '../../assets/images/student_kunal.jpg';

const TestimonialsSection = () => {
  const [currentTesti, setCurrentTesti] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const { showToast } = useModal();

  const testimonials = [
    {
      name: 'Marcus Reyes',
      role: 'IT Support Learner',
      image: marcusImg,
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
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
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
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
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      course: 'Systems Engineer Certificate Program',
      rating: '4.9 rating',
      duration: '2:35',
      quote:
        '"Guided labs on Cisco IOS and Windows Server made the difference. I went from theory to actually configuring real environments."'
    }
  ];

  const handlePrev = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setOpacity(0);
    setTimeout(() => {
      setCurrentTesti((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setOpacity(1);
    }, 150);
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setOpacity(0);
    setTimeout(() => {
      setCurrentTesti((prev) => (prev + 1) % testimonials.length);
      setOpacity(1);
    }, 150);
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
        showToast(`Playing testimonial: ${current.name}`);
      }).catch(err => {
        console.error("Video failed to play:", err);
      });
    }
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
          onClick={togglePlay}
          style={{ position: 'relative', cursor: 'pointer', overflow: 'hidden', minHeight: '260px' }}
        >
          {isPlaying ? (
            <video
              ref={videoRef}
              src={current.videoUrl}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', position: 'absolute', inset: 0 }}
              controls
              autoPlay
              onEnded={() => setIsPlaying(false)}
            />
          ) : (
            <>
              {current.image && <img src={current.image} alt={current.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
              <div className="overlay" style={{ background: 'rgba(0,0,0,0.3)' }}></div>
              <span className="testi-tag">Student Testimonial</span>
              <div className="play-circle">▶</div>
              <div className="testi-name-box">
                <div className="name">{current.name}</div>
                <div className="role">{current.role}</div>
              </div>
              <div className="testi-duration">{current.duration}</div>
              <video
                ref={videoRef}
                src={current.videoUrl}
                style={{ display: 'none' }}
              />
            </>
          )}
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
