import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { useRef } from 'react';

function RevealText({ lines, progress, range }: { lines: string[], progress: MotionValue<number>, range: [number, number] }) {
  const totalChars = lines.join("").length;
  const step = (range[1] - range[0]) / totalChars;
  
  let charCount = 0;

  return (
    <h2 className="flex flex-col text-[10vw] leading-[0.85] font-medium tracking-tight uppercase">
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex">
          {line.split("").map((char, i) => {
            const start = range[0] + charCount * step * 0.5;
            const end = start + (range[1] - range[0]) * 0.5;
            charCount++;
            const y = useTransform(progress, [start, end], ["100%", "0%"]);
            return (
              <span key={i} className="overflow-hidden inline-block pb-2">
                <motion.span style={{ y, display: 'inline-block', whiteSpace: 'pre' }}>
                  {char}
                </motion.span>
              </span>
            );
          })}
        </div>
      ))}
    </h2>
  );
}

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section id="studio" ref={containerRef} className="relative h-screen flex items-center overflow-hidden bg-[#0a2530] text-white z-20">
      <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
        <motion.div style={{ y }} className="flex flex-col gap-4">
          <RevealText 
            lines={["Merge The", "Whole Process", "Into One"]} 
            progress={scrollYProgress} 
            range={[0.2, 0.6]} 
          />
        </motion.div>
      </div>
      
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[80%] opacity-50 overflow-hidden">
        <motion.img 
          style={{ y: useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]) }}
          src="https://lh3.googleusercontent.com/d/1Thx5zpGwwnNF2EMxFdHSdtxTOGQa8nUM"
          alt="Process"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
