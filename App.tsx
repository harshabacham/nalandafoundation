import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ImpactSection from './components/ImpactSection';
import TestimonialsSection from './components/TestimonialsSection';
import GetInvolvedSection from './components/GetInvolvedSection';
import PartnersSection from './components/PartnersSection';
import Footer from './components/Footer';
import ProgramsSection from './components/ProgramsSection';

const App: React.FC = () => {
  return (
    <div className="bg-nalanda-cream text-nalanda-brown font-sans">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProgramsSection />
        <ImpactSection />
        <TestimonialsSection />
        <PartnersSection />
        <GetInvolvedSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;