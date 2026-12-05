import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CameraCalculator from './components/CameraCalculator';
import PlfGradingManualSection from './components/PlfGradingManualSection';
import Apc40ControllerSection from './components/Apc40ControllerSection';
import LutWorkflowSection from './components/LutWorkflowSection';
import StoryboardGallery from './components/StoryboardGallery';
import LightboxModal from './components/LightboxModal';
import ShortFilmsSection from './components/ShortFilmsSection';
import SoundDesignSection from './components/SoundDesignSection';
import Footer from './components/Footer';
import MobileBottomDock from './components/MobileBottomDock';
import { STORYBOARD_ITEMS } from './data/storyboards';

export default function App() {
  const [activeSection, setActiveSection] = useState('setup');
  const [selectedStoryboard, setSelectedStoryboard] = useState(null);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedStoryboard) return;
      if (e.key === 'Escape') {
        setSelectedStoryboard(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStoryboard]);

  const handlePrev = () => {
    if (!selectedStoryboard) return;
    const currentIndex = STORYBOARD_ITEMS.findIndex((item) => item.id === selectedStoryboard.id);
    const prevIndex = (currentIndex - 1 + STORYBOARD_ITEMS.length) % STORYBOARD_ITEMS.length;
    setSelectedStoryboard(STORYBOARD_ITEMS[prevIndex]);
  };

  const handleNext = () => {
    if (!selectedStoryboard) return;
    const currentIndex = STORYBOARD_ITEMS.findIndex((item) => item.id === selectedStoryboard.id);
    const nextIndex = (currentIndex + 1) % STORYBOARD_ITEMS.length;
    setSelectedStoryboard(STORYBOARD_ITEMS[nextIndex]);
  };

  const handleSelectById = (id) => {
    const found = STORYBOARD_ITEMS.find((item) => item.id === id);
    if (found) {
      setSelectedStoryboard(found);
    }
  };

  return (
    <div className="min-h-screen bg-carbon-950 text-neutral-100 flex flex-col selection:bg-cinema-amber/30 selection:text-cinema-amber">
      {/* Top Sticky Navigation */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Content Area */}
      <main className="flex-grow pb-16 lg:pb-0">
        {/* Hero Section */}
        <Hero
          onExploreStoryboards={() => {
            const el = document.getElementById('storyboard');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenCalculator={() => {
            const el = document.getElementById('calculator');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Section 1: Camera & Drone Setup & Shutter Calculator */}
        <CameraCalculator />

        {/* Section 1.5: 3D LUTs, Sony a6700 On-Set & DaVinci Resolve 5 Nodes */}
        <LutWorkflowSection />

        {/* Section 1.8: PLF Grading OpenFX Suite, GPU Color Science & DaVinci Manual */}
        <PlfGradingManualSection />

        {/* Section 1.9: Akai APC40 mkII Hardware Controller for DaVinci Resolve (PC & Mac) */}
        <Apc40ControllerSection />

        {/* Section 2: Storyboard, Video Frame Lessons & Framing Gallery */}
        <StoryboardGallery onSelectStoryboard={setSelectedStoryboard} />

        {/* Section 3: 5 Alpine Mini Short-Films */}
        <ShortFilmsSection onSelectStoryboardById={handleSelectById} />

        {/* Section 4: Laoum Sound Studio Synthesis Direction */}
        <SoundDesignSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* iPhone Thumb-Friendly Bottom Dock */}
      <MobileBottomDock activeSection={activeSection} onNavigate={setActiveSection} />

      {/* Interactive Lightbox Modal */}
      {selectedStoryboard && (
        <LightboxModal
          storyboard={selectedStoryboard}
          onClose={() => setSelectedStoryboard(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </div>
  );
}
