import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

const images = [
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1465301055284-72f355cfd745?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1485627941502-d2e6429fa2b0?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1496564203457-11bb12075d90?q=80&w=1000&auto=format&fit=crop"
];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Parallax transforms for columns - All moving up to clear the bottom
  const y1 = useTransform(smoothProgress, [0, 1], [0, -1000]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, -1500]); 
  const y3 = useTransform(smoothProgress, [0, 1], [0, -800]);
  const y4 = useTransform(smoothProgress, [0, 1], [0, -1200]);

  // Signature Animation
  const signatureOpacity = useTransform(smoothProgress, [0.6, 0.9], [0, 1]);
  const signatureScale = useTransform(smoothProgress, [0.6, 0.9], [0.8, 1]);
  const signatureSpacing = useTransform(smoothProgress, [0.6, 0.9], ["0em", "0.2em"]);

  return (
    <section id="news" ref={containerRef} className="relative h-[250vh] bg-[#0a0a0a]">
      {/* Gradient Blend from Projects */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white via-white/60 to-transparent z-0 pointer-events-none" />
      
      <div className="sticky top-0 h-screen w-full flex gap-4 p-4 items-center justify-center overflow-hidden z-10">
        
        {/* Column 1 */}
        <Column images={[images[0], images[1], images[2]]} y={y1} />
        
        {/* Column 2 */}
        <Column images={[images[3], images[4], images[5]]} y={y2} className="mt-[-50vh]" />
        
        {/* Column 3 */}
        <Column images={[images[6], images[7], images[8]]} y={y3} />
        
        {/* Column 4 */}
        <Column images={[images[9], images[10], images[11]]} y={y4} className="mt-[-30vh]" />

        {/* Overlay Text - Visual Narrative (Fades out earlier) */}
        <motion.div 
          style={{ opacity: useTransform(smoothProgress, [0.4, 0.6], [1, 0]) }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
        >
          <h2 
            className="text-[15vw] font-black uppercase tracking-tighter text-white leading-none text-center drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]"
            data-hover-type="text"
          >
            Visual<br/>Narrative
          </h2>
        </motion.div>
      </div>

      {/* Bottom Signature - RENE ARCHITECTS (Text Removed) */}
      <div className="absolute bottom-0 left-0 right-0 h-[50vh] flex flex-col items-center justify-center z-30 pointer-events-none">
        {/* Gradient Fade for smooth transition */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
        
        {/* Solid Background to cover images */}
        <div className="absolute inset-0 top-32 bg-[#0a0a0a]" />
      </div>
    </section>
  );
}

function Column({ images, y, className = "" }: { images: string[], y: any, className?: string }) {
  return (
    <motion.div 
      style={{ y }} 
      className={`relative w-1/4 flex flex-col gap-4 min-w-[200px] ${className}`}
    >
      {images.map((src, i) => (
        <div 
          key={i} 
          className="relative w-full aspect-[3/4] overflow-hidden rounded-lg transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group hover:z-10 hover:scale-[1.03] hover:shadow-[0_30px_60px_rgba(0,0,0,0.6)] hover:-translate-y-2 cursor-pointer bg-[#0a0a0a]"
        >
          {/* Base Image with Parallax Scale and Color Grading */}
          <img 
            src={src} 
            alt="Rene Architect - Premium Architectural Design Project" 
            className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] filter brightness-75 contrast-125 group-hover:brightness-110 group-hover:contrast-100"
          />
          
          {/* Dark Overlay that fades out */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 ease-out" />
          
          {/* Cinematic Glare Effect (Sweeps across on hover) */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-40 bg-gradient-to-tr from-transparent via-white to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-all duration-1000 ease-in-out mix-blend-overlay pointer-events-none" />
          
          {/* Inner Border Glow */}
          <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 rounded-lg transition-colors duration-700 pointer-events-none" />
        </div>
      ))}
    </motion.div>
  );
}
