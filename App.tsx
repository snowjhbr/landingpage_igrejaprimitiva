import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import MinistriesSection from './components/MinistriesSection';
import PastorsSection from './components/PastorsSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <AboutSection />
        <GallerySection />
        <MinistriesSection />
        <PastorsSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;