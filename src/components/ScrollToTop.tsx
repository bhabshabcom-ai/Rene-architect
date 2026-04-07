import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);

  const { scrollYProgress } = useScroll();
  
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button after scrolling a bit (e.g., 0.5x viewport height)
      if (window.scrollY > window.innerHeight * 0.5) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Check background color at the button's position (bottom left)
      const x = 48; 
      const y = window.innerHeight - 48;
      const elements = document.elementsFromPoint(x, y);
      
      for (const el of elements) {
        if (el.closest('#scroll-to-top')) continue;
        
        const style = window.getComputedStyle(el);
        const bg = style.backgroundColor;
        
        const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (match) {
          const a = bg.includes('rgba') ? parseFloat(bg.split(',')[3]) : 1;
          if (a > 0.1) {
            const r = parseInt(match[1]);
            const g = parseInt(match[2]);
            const b = parseInt(match[3]);
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            setIsDarkBg(luminance < 0.6);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    window.addEventListener('resize', toggleVisibility, { passive: true });
    
    toggleVisibility();

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
      window.removeEventListener('resize', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  // Claymorphism Styles
  const clayStyles = isDarkBg
    ? {
        backgroundColor: '#1a1a1a',
        borderRadius: '28px 12px 28px 28px',
        boxShadow: isHovered
          ? '12px 12px 24px rgba(0, 0, 0, 0.5), -4px -4px 16px rgba(255, 255, 255, 0.05), inset 6px 6px 12px rgba(255, 255, 255, 0.1), inset -8px -8px 16px rgba(0, 0, 0, 0.6)'
          : '8px 8px 16px rgba(0, 0, 0, 0.4), -2px -2px 12px rgba(255, 255, 255, 0.02), inset 4px 4px 8px rgba(255, 255, 255, 0.05), inset -6px -6px 12px rgba(0, 0, 0, 0.5)',
        border: 'none',
      }
    : {
        backgroundColor: '#f8f9fa',
        borderRadius: '28px 12px 28px 28px',
        boxShadow: isHovered
          ? '16px 16px 32px rgba(0, 0, 0, 0.08), -8px -8px 20px rgba(255, 255, 255, 0.9), inset 8px 8px 16px rgba(255, 255, 255, 1), inset -10px -10px 20px rgba(0, 0, 0, 0.04)'
          : '12px 12px 24px rgba(0, 0, 0, 0.05), -6px -6px 16px rgba(255, 255, 255, 0.7), inset 6px 6px 12px rgba(255, 255, 255, 1), inset -8px -8px 16px rgba(0, 0, 0, 0.02)',
        border: 'none',
      };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="scroll-to-top"
          initial={{ opacity: 0, scale: 0.5, x: -40, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.5, x: -40, rotate: -15 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          whileHover={{ scale: 1.05, y: -5, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="fixed left-6 bottom-12 md:left-12 md:bottom-16 z-50 w-14 h-14 md:w-16 md:h-16 flex items-center justify-center cursor-pointer group transition-all duration-300"
          style={clayStyles}
          aria-label="Scroll to top"
        >
          {/* Progress Circle (Dynamic) */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none overflow-visible" viewBox="0 0 64 64">
            {/* Background track */}
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke={isDarkBg ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)"}
              strokeWidth="2"
            />
            {/* Animated progress line */}
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke={isDarkBg ? "rgba(255, 255, 255, 0.8)" : "rgba(0, 0, 0, 0.5)"}
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          {/* Minimalist Icon */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <motion.div
              animate={isHovered ? { y: -2 } : { y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className={isDarkBg ? 'text-white/90' : 'text-black/70'}
              >
                <path d="M18 15l-6-6-6 6" />
              </svg>
              
              <motion.div 
                animate={isHovered ? { scale: 1.2, opacity: 1 } : { scale: 1, opacity: 0.4 }}
                className={`w-1.5 h-1.5 rounded-full mt-1 ${isDarkBg ? 'bg-white' : 'bg-black'}`}
              />
            </motion.div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
