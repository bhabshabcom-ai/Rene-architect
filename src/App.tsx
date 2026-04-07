import { useState } from 'react';
import SmoothScroll from './components/SmoothScroll';
import Intro from './components/Intro';
import Lobby from './components/Lobby';
import Header from './components/Header';
import FloatingMenu from './components/FloatingMenu';
import ScrollToTop from './components/ScrollToTop';
import LiveFavicon from './components/LiveFavicon';
import Hero from './components/Hero';
import Process from './components/Process';
import IntegratedProcess from './components/IntegratedProcess';
import GallerySection from './components/GallerySection';
import ExpansionSection from './components/ExpansionSection';
import Stats from './components/Stats';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import TestimonialsSection from './components/TestimonialsSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Noise from './components/Noise';
import BackgroundMusic from './components/BackgroundMusic';

export default function App() {
  const [lobbyActive, setLobbyActive] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <SmoothScroll>
      <BackgroundMusic />
      <Noise />
      <LiveFavicon />
      
      {!introComplete && (
        <div className="fixed inset-0 z-[100] overflow-hidden pointer-events-auto">
          {lobbyActive ? (
            <Lobby onComplete={() => setLobbyActive(false)} />
          ) : (
            <Intro onComplete={() => {
              setIntroComplete(true);
            }} />
          )}
        </div>
      )}
      
      <div className={`transition-opacity duration-1000 ${introComplete ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none h-0 overflow-hidden'}`}>
        <Header />
        <FloatingMenu />
        <ScrollToTop />
        
        <main>
          <Hero />
          <Process />
          <IntegratedProcess />
          <GallerySection />
          <ExpansionSection />
          <Stats />
          <Projects />
          <Gallery />
          <TestimonialsSection />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </SmoothScroll>
  );
}
