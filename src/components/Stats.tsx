import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  
  // Reveal animation for the section content
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0, 0.2], [50, 0]);

  return (
    <section ref={containerRef} className="relative py-40 overflow-hidden bg-[#7b75c4] text-white">
      
      <motion.div 
        style={{ opacity, y: contentY }}
        className="max-w-7xl mx-auto px-4 relative z-10"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-16">
          <motion.div style={{ y: y1 }} className="flex-1">
            <h2 className="text-[8vw] leading-[0.85] font-black tracking-tighter uppercase">
              Since<br />2010
            </h2>
          </motion.div>
          <motion.div style={{ y: y2 }} className="flex-1 text-right">
            <h2 className="text-[8vw] leading-[0.85] font-black tracking-tighter uppercase">
              Based In<br />Chattogram
            </h2>
          </motion.div>
        </div>
        
        <div className="mt-32 text-center">
          <motion.h2 
            style={{ scale: useTransform(scrollYProgress, [0, 1], [0.8, 1.2]) }}
            className="text-[12vw] leading-none font-black tracking-tighter uppercase"
          >
            300+ Projects
          </motion.h2>
        </div>
      </motion.div>
    </section>
  );
}
