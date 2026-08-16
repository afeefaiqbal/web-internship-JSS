import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ProgramsSection from '../components/home/ProgramsSection';
import LearningPathHelper from '../components/home/LearningPathHelper';
import CoursesSection from '../components/home/CoursesSection';
import FeaturesSection from '../components/home/FeaturesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ProcessSection from '../components/home/ProcessSection';
import CtaSection from '../components/home/CtaSection';
import '../styles/home.css';

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <ProgramsSection />
      <LearningPathHelper />
      <CoursesSection />
      <FeaturesSection />
      <TestimonialsSection />
      <ProcessSection />
      <CtaSection />
    </div>
  );
};

export default Home;
