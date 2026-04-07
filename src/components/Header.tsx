import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(true); // Default to true as the hero is dark

  useEffect(() => {
    const checkColor = () => {
      // Check the background color at the top left corner where the logo is
      const x = 48;
      const y = 40;
      const elements = document.elementsFromPoint(x, y);
      
      for (const el of elements) {
        if (el.closest('header')) continue;
        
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

    window.addEventListener('scroll', checkColor, { passive: true });
    window.addEventListener('resize', checkColor, { passive: true });
    const timeoutId = setTimeout(checkColor, 100);

    return () => {
      window.removeEventListener('scroll', checkColor);
      window.removeEventListener('resize', checkColor);
      clearTimeout(timeoutId);
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-8 py-6 transition-colors duration-500 ${isDarkBg ? 'text-white' : 'text-black'}`}
    >
      <div className="flex items-center">
        <motion.img 
          src="https://lh3.googleusercontent.com/d/11Qz60FTSjMZFT6sslpSbqueZMSbDhjoW" 
          alt="Rene Architect Logo" 
          animate={{ 
            filter: isDarkBg 
              ? 'invert(0.9) sepia(0.1) saturate(0.5) brightness(1.1)' // Soft Pearl/Titanium for dark backgrounds
              : 'invert(0.1) sepia(0.2) saturate(0.3) brightness(0.15)' // Deep Graphite/Ink for light backgrounds
          }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-[80px] h-auto object-contain will-change-[filter] pl-[1px] -ml-[13px] mr-[5px] -mt-[7px] -mb-[2px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
        />
      </div>
    </motion.header>
  );
}
