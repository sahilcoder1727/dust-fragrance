import React from 'react';

import { useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedVideos from './components/FeaturedVideos';
import Events from './components/Events';
import Gallery from './components/Gallery';
import History from './components/History';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Nav from './components/Nav';
import BackgroundEffects from './components/BackgroundEffects';
import EnterExperience from './components/EnterExperience';
import { motion, useScroll, useSpring } from 'motion/react';
import { useAudioStore } from './store/audioStore';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { isStarted, isMuted, setMuted } = useAudioStore();
  const gallopSoundRef = useRef<HTMLAudioElement | null>(null);
  const whinnySoundRef = useRef<HTMLAudioElement | null>(null);
  const lastScrollPos = useRef(0);
  const scrollStopTimeoutRef = useRef<number | null>(null);
  const hasPlayedWhinnyRef = useRef(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [autoplayFailed, setAutoplayFailed] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Try to play sound immediately (unmuted)
    if (isStarted && whinnySoundRef.current && !hasPlayedWhinnyRef.current) {
      whinnySoundRef.current.volume = 0.35;
      whinnySoundRef.current.currentTime = 0;
      whinnySoundRef.current.play()
        .then(() => {
          // Autoplay succeeded - sound is playing unmuted
          hasPlayedWhinnyRef.current = true;
        })
        .catch(() => {
          // Autoplay blocked by browser - fall back to muted approach
          setAutoplayFailed(true);
          if (whinnySoundRef.current) {
            whinnySoundRef.current.muted = true;
            whinnySoundRef.current.play().catch(() => {});
            hasPlayedWhinnyRef.current = true;
          }
        });
    }
  }, [isStarted]);

  // If autoplay failed, unmute on first user interaction
  useEffect(() => {
    if (autoplayFailed && hasInteracted && whinnySoundRef.current) {
      whinnySoundRef.current.muted = false;
      whinnySoundRef.current.currentTime = 0;
      whinnySoundRef.current.play().catch(() => {});
    }
  }, [autoplayFailed, hasInteracted]);

  useEffect(() => {
    const handleInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
      }
    };
    const events = ['click', 'scroll', 'touchstart', 'keydown'];
    events.forEach(event => window.addEventListener(event, handleInteraction, { once: true }));
    return () => events.forEach(event => window.removeEventListener(event, handleInteraction));
  }, [hasInteracted]);

  useEffect(() => {
    if (!isStarted) {
      if (gallopSoundRef.current) {
        gallopSoundRef.current.pause();
        gallopSoundRef.current.currentTime = 0;
      }
      if (whinnySoundRef.current) {
        whinnySoundRef.current.pause();
      }
      return;
    }

    if (gallopSoundRef.current) {
      gallopSoundRef.current.loop = true;
      gallopSoundRef.current.volume = isMobile ? 0.14 : 0.1;
    }

    const stopGalloping = () => {
      if (gallopSoundRef.current) {
        gallopSoundRef.current.pause();
        gallopSoundRef.current.currentTime = 0;
      }
    };

    const handleScroll = () => {
      const currentPos = window.scrollY;
      const isScrollingDown = currentPos > lastScrollPos.current;

      if (isScrollingDown && gallopSoundRef.current?.paused) {
        gallopSoundRef.current.play().catch(() => {});
      } else if (!isScrollingDown) {
        stopGalloping();
      }

      if (scrollStopTimeoutRef.current) {
        window.clearTimeout(scrollStopTimeoutRef.current);
      }
      scrollStopTimeoutRef.current = window.setTimeout(() => {
        stopGalloping();
      }, 160);

      lastScrollPos.current = currentPos;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollStopTimeoutRef.current) {
        window.clearTimeout(scrollStopTimeoutRef.current);
        scrollStopTimeoutRef.current = null;
      }
      if (gallopSoundRef.current) {
        gallopSoundRef.current.pause();
        gallopSoundRef.current.currentTime = 0;
      }
    };
  }, [isStarted, isMobile]);

  useEffect(() => {
    return () => {
      if (scrollStopTimeoutRef.current) {
        window.clearTimeout(scrollStopTimeoutRef.current);
      }
      if (gallopSoundRef.current) {
        gallopSoundRef.current.pause();
      }
      if (whinnySoundRef.current) {
        whinnySoundRef.current.pause();
      }
    };
  }, []);

  return (
    <div className={`relative min-h-screen bg-charcoal ${isStarted ? 'overflow-auto' : 'overflow-hidden h-screen'}`}>
      <EnterExperience />
      
      <audio 
        ref={gallopSoundRef} 
        src="/audio/galloping.mp3" 
        preload="auto"
      />
      
      <audio 
        ref={whinnySoundRef} 
        src="/audio/whinny.mp3"
        preload="auto"
      />

      {!isMobile && <CustomCursor />}
      <Nav />
      <BackgroundEffects />
      
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[10000] origin-left"
        style={{ scaleX }}
      />

      <main className="relative z-10">
        <Hero />
        <About />
        <History />
        <FeaturedVideos />
        <Events />
        <Gallery />
        <Contact />
      </main>
    </div>
  );
}
