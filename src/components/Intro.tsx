import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Intro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Phase 1: Logo Reveal (0s - 1.5s)
    const timer1 = setTimeout(() => setPhase(1), 500);
    
    // Phase 2: Text Reveal (1.5s - 3s)
    const timer2 = setTimeout(() => setPhase(2), 2000);

    // Phase 3: Exit (3.5s)
    const timer3 = setTimeout(() => {
      setPhase(3);
      setTimeout(onComplete, 1000); // Wait for exit animation
    }, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-[#0C2833] overflow-hidden"
      initial={{ y: 0 }}
      animate={phase === 3 ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative flex flex-col items-center justify-center z-10">
        {/* Logo Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={phase >= 1 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <img 
            src="https://lh3.googleusercontent.com/d/11Qz60FTSjMZFT6sslpSbqueZMSbDhjoW" 
            alt="Rene Architect Logo" 
            className="h-24 md:h-40 object-contain invert brightness-0"
          />
        </motion.div>

        {/* Text Animation */}
        <div className="overflow-hidden h-16 md:h-24 flex items-center">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={phase >= 2 ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="text-4xl md:text-6xl font-black tracking-[0.2em] text-white uppercase text-center"
          >
            Rene Architect
          </motion.h1>
        </div>
      </div>

      {/* Decorative Lines */}
      <motion.div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        initial={{ opacity: 0 }}
        animate={phase >= 1 ? { opacity: 0.1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-white/20" />
        <div className="absolute right-1/4 top-0 bottom-0 w-[1px] bg-white/20" />
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/20" />
      </motion.div>
    </motion.div>
  );
}
