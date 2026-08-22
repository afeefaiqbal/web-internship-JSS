import React, { useState } from 'react';
import { useModal } from '../../context/ModalContext';

const LearningPathHelper = () => {
  const [selectedChipIndex, setSelectedChipIndex] = useState(null);
  const [learnText, setLearnText] = useState('');
  const { showToast, openModal } = useModal();

  const chips = [
    { label: 'I am new to IT', text: 'I am new to IT and want to work in IT support.' },
    { label: 'IT Support or Helpdesk', text: 'I want to grow my skills in IT Support or Helpdesk roles.' },
    { label: 'Systems & networking', text: 'I want to learn Systems & networking fundamentals.' },
    { label: 'Cybersecurity', text: 'I want to build a career in Cybersecurity.' },
    { label: 'Cloud', text: 'I want to specialize in Cloud engineering.' },
    { label: 'AI or data', text: 'I am interested in AI or data roles.' }
  ];

  const handleChipClick = (index, text) => {
    setSelectedChipIndex(index);
    setLearnText(text);
  };

  const handleFindPath = () => {
    // Agar input khali ho (trim se spaces bhi check hoti hain)
    if (!learnText.trim()) {
      showToast('Please enter what you want to learn first.');
      return;
    }

    // Agar data entered ho toh modal open kare
    openModal('referral');
  };

  return (
    <section className="helper-section" id="helper">
      <div className="helper-card">
        <div className="helper-left">
          <span className="eyebrow">Learning Path Helper</span>
          <h2>Not sure where to begin?</h2>
          <p>
            Tell us the IT role or skill you want. The helper recommends from JobSkillShare Programs and Courses already available.
          </p>
          <div className="chip-row">
            {chips.map((chip, idx) => (
              <div
                key={idx}
                className={`chip ${selectedChipIndex === idx ? 'selected' : ''}`}
                onClick={() => handleChipClick(idx, chip.text)}
              >
                {chip.label}
              </div>
            ))}
          </div>
        </div>

        <div className="helper-right">
          <label htmlFor="learnTextarea">WHAT DO YOU WANT TO LEARN?</label>
          <textarea
            id="learnTextarea"
            placeholder="Example: I am new to IT and want to work in IT support."
            value={learnText}
            onChange={(e) => setLearnText(e.target.value)}
          ></textarea>
          <button className="btn btn-blue find-path-btn" onClick={handleFindPath}>
            ⌾ Find My Learning Path
          </button>
          <div className="fine">Free to try · No credit card required</div>
        </div>
      </div>
    </section>
  );
};

export default LearningPathHelper;