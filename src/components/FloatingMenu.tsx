import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';

const links = [
  { title: "Projects", href: "#projects" },
  { title: "Studio", href: "#studio" },
  { title: "News", href: "#news" },
  { title: "Contact", href: "#contact" }
];

export default function FloatingMenu() {
  const [isHovered, setIsHovered] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const checkColor = () => {
      // Check the background color at the top right corner
      const x = window.innerWidth - 48;
      const y = 48;
      const elements = document.elementsFromPoint(x, y);
      
      for (const el of elements) {
        if (el.closest('#floating-menu')) continue;
        
        const style = window.getComputedStyle(el);
        const bg = style.backgroundColor;
        
        const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (match) {
          const a = bg.includes('rgba') ? parseFloat(bg.split(',')[3]) : 1;
          if (a > 0.1) {
            const r = parseInt(match[1]);
            const g = parseInt(match[2]);
            const b = parseInt(match[3]);
            // Calculate relative luminance
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            // Threshold of 0.6 to consider #7b75c4 (Stats section) as dark
            setIsDarkBg(luminance < 0.6);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', checkColor, { passive: true });
    window.addEventListener('resize', checkColor, { passive: true });
    
    // Initial check after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(checkColor, 100);

    return () => {
      window.removeEventListener('scroll', checkColor);
      window.removeEventListener('resize', checkColor);
      clearTimeout(timeoutId);
    };
  }, []);

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    window.dispatchEvent(new CustomEvent('toggle-music-mute', { detail: { isMuted: newMuted } }));
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const textColorClass = isDarkBg ? 'text-white' : 'text-black';
  const bgColorClass = isDarkBg ? 'bg-white' : 'bg-black';
  const hoverBgClass = isDarkBg ? 'group-hover:bg-white/10' : 'group-hover:bg-black/5';

  // Glass Morphism "Water Drop" effect
  const glassStyles = isDarkBg
    ? {
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02))',
        backdropFilter: 'blur(32px) saturate(160%)',
        WebkitBackdropFilter: 'blur(32px) saturate(160%)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.1), inset 0 -2px 4px rgba(0, 0, 0, 0.1), 0 10px 20px -5px rgba(0, 0, 0, 0.3)',
      }
    : {
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.1))',
        backdropFilter: 'blur(32px) saturate(160%)',
        WebkitBackdropFilter: 'blur(32px) saturate(160%)',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.6), inset 0 -2px 4px rgba(0, 0, 0, 0.02), 0 10px 20px -5px rgba(0, 0, 0, 0.1)',
      };

  return (
    <div 
      id="floating-menu"
      className={`fixed right-6 top-6 md:right-12 md:top-8 z-50 flex items-start gap-3 ${textColorClass}`}
    >
      {/* Volume Toggle Button */}
      <motion.button
        onClick={toggleMute}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-[52px] h-[52px] flex items-center justify-center rounded-[14px] cursor-pointer transition-all duration-300"
        style={glassStyles}
      >
        <AnimatePresence mode="wait">
          {isMuted ? (
            <motion.div
              key="muted"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <VolumeX size={20} strokeWidth={1.5} />
            </motion.div>
          ) : (
            <motion.div
              key="unmuted"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <Volume2 size={20} strokeWidth={1.5} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Main Menu Button */}
      <div 
        className="flex flex-col items-end"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div 
          layout
          className="flex flex-col items-end overflow-hidden will-change-[width,height,border-radius]"
          style={{
            ...glassStyles,
            background: isHovered 
              ? (isDarkBg ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))' : 'linear-gradient(135deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.2))')
              : glassStyles.background,
            boxShadow: isHovered
              ? (isDarkBg ? 'inset 0 4px 8px rgba(255, 255, 255, 0.2), inset 0 -4px 8px rgba(0, 0, 0, 0.2), 0 25px 50px -12px rgba(0, 0, 0, 0.5)' : 'inset 0 4px 8px rgba(255, 255, 255, 0.8), inset 0 -4px 8px rgba(0, 0, 0, 0.05), 0 25px 50px -12px rgba(0, 0, 0, 0.15)')
              : glassStyles.boxShadow,
          }}
          whileHover={{ scale: 1.01 }}
          animate={{ 
            height: isHovered ? 'auto' : '52px',
            width: isHovered ? '220px' : '52px',
            borderRadius: isHovered ? '24px' : '14px',
          }}
          transition={{ 
            type: "spring", 
            stiffness: 200, 
            damping: 25, 
            mass: 1,
            layout: { duration: 0.4, ease: [0.23, 1, 0.32, 1] }
          }}
        >
          <div className="w-full flex justify-end">
            <div className="w-[52px] h-[52px] flex-shrink-0 flex items-center justify-center cursor-pointer">
              {/* Custom 3-Line Hamburger Icon */}
              <div className="w-5 h-3.5 relative">
                <motion.span 
                  animate={isHovered ? { rotate: 45, top: "50%", y: "-50%" } : { rotate: 0, top: "0%", y: "0%" }} 
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute left-0 w-full h-[1.5px] block origin-center ${bgColorClass} shadow-[0_0.5px_1px_rgba(0,0,0,0.1)]`}
                />
                <motion.span 
                  animate={isHovered ? { opacity: 0, scale: 0, x: 10 } : { opacity: 1, scale: 1, x: 0 }} 
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1.5px] block origin-center ${bgColorClass} shadow-[0_0.5px_1px_rgba(0,0,0,0.1)]`}
                />
                <motion.span 
                  animate={isHovered ? { rotate: -45, bottom: "50%", y: "50%" } : { rotate: 0, bottom: "0%", y: "0%" }} 
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute left-0 w-full h-[1.5px] block origin-center ${bgColorClass} shadow-[0_0.5px_1px_rgba(0,0,0,0.1)]`}
                />
              </div>
            </div>
          </div>
          
          <AnimatePresence>
            {isHovered && (
              <motion.div 
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-1 w-full px-4 pb-6"
              >
                {links.map((link, i) => (
                  <motion.a
                    key={i}
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ delay: i * 0.02, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full text-right text-sm font-light tracking-[0.3em] uppercase py-3 px-4 relative group flex justify-end items-center overflow-hidden rounded-xl transition-colors duration-500 ${textColorClass}`}
                  >
                    {/* Smooth background hover effect */}
                    <span className={`absolute inset-0 w-full h-full bg-transparent transition-all duration-500 ease-out ${hoverBgClass}`} />
                    
                    {/* Text translation on hover */}
                    <span className="relative z-10 group-hover:-translate-x-4 transition-transform duration-500 ease-out">{link.title}</span>
                    
                    {/* Dot indicator */}
                    <span className={`absolute right-4 w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out scale-0 group-hover:scale-100 ${bgColorClass}`} />
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
