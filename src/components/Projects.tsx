import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const projects = [
  {
    title: "Emerald Silence",
    image: "https://lh3.googleusercontent.com/d/1LSCQ2mnLp1IKlcIQTLdpWGX0X3y97GfK",
    color: "#2d4a3e"
  },
  {
    title: "Sunlit Solitude",
    image: "https://lh3.googleusercontent.com/d/1UORlNvfYeZI1J3Aq3yaPhSchdrKRWp0F",
    color: "#8c7a6b"
  },
  {
    title: "Earth and Light",
    image: "https://lh3.googleusercontent.com/d/1RDZQquOeaXXGgFVlaS14GdqNHzp9V915",
    color: "#5a5045"
  },
  {
    title: "Urban Oasis",
    image: "https://lh3.googleusercontent.com/d/16PeouPuEdwnEzjkiQmt6VfRX2QWmh5cJ",
    color: "#3a5a28"
  }
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section id="projects" ref={containerRef} className="relative bg-white pb-32">
      {/* Gradient Blend from Stats */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#7b75c4] via-[#7b75c4]/60 to-transparent z-0 pointer-events-none" />
      
      {projects.map((project, i) => {
        const targetScale = 1 - ((projects.length - 1 - i) * 0.05);
        return (
          <ProjectCard 
            key={i} 
            i={i} 
            {...project} 
            progress={scrollYProgress} 
            range={[i * .25, 1]} 
            targetScale={targetScale} 
          />
        );
      })}
    </section>
  );
}

function ProjectCard({ i, title, image, color, progress, range, targetScale }: any) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <div ref={containerRef} className="h-screen flex items-center justify-center sticky top-0 z-10">
      <motion.div 
        style={{ backgroundColor: color, scale, y: `calc(-5vh + ${i * 25}px)`, opacity }} 
        className="relative flex flex-col items-center justify-center w-[90vw] md:w-[80vw] h-[80vh] rounded-[2.5rem] p-8 origin-top overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] group cursor-pointer border border-white/10"
      >
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#0a0a0a]">
          {/* Base Image with Scroll Parallax Scale */}
          <motion.img 
            style={{ scale: imageScale }}
            src={image} 
            alt={`Rene Architect - ${title} Architecture Project`} 
            className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
          />
          
          {/* Permanent Dark Overlay for Text Legibility */}
          <div className="absolute inset-0 bg-black/30 transition-colors duration-700 ease-out group-hover:bg-black/40" />
          
          {/* Gradient for bottom text if needed, or just center */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
        </div>

        {/* Premium Text Styling */}
        <h2 className="relative text-5xl md:text-7xl font-medium tracking-tight uppercase text-white z-20 pointer-events-none drop-shadow-lg text-center">
          {title}
        </h2>
        
        {/* Inner Border Glow */}
        <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 rounded-[2.5rem] transition-colors duration-700 pointer-events-none z-20" />
      </motion.div>
    </div>
  );
}
