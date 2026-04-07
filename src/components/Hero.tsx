import { motion, useScroll, useTransform, useSpring, MotionValue } from 'motion/react';
import { useRef } from 'react';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20, restDelta: 0.001 });

  // Image Animation (0 - 0.6)
  const widthImage = useTransform(smoothProgress, [0, 0.6], ["100%", "45vw"]);
  const heightImage = useTransform(smoothProgress, [0, 0.6], ["100%", "30vh"]);
  const borderRadiusImage = useTransform(smoothProgress, [0, 0.6], ["0px", "24px"]);
  
  // Fade out for static elements
  const opacityStatic = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  const socialLinks = [
    { Icon: Facebook, href: "https://www.facebook.com/renearchitects/" },
    { Icon: Instagram, href: "https://www.instagram.com/renearchitects/" },
    { Icon: Linkedin, href: "https://bd.linkedin.com/company/renearchitects" }
  ];

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-white font-inter">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-white">
        
        {/* WE DESIGN & WE BUILD Text Container */}
        <div className="absolute inset-0 flex flex-col items-center justify-between py-[4vh] md:py-[6vh] z-0 pointer-events-none">
          <ScrollRevealText text="WE DESIGN" progress={smoothProgress} range={[0.38, 0.55]} direction="down" outroRange={[0.85, 0.95]} />
          <ScrollRevealText text="WE BUILD" progress={smoothProgress} range={[0.55, 0.72]} direction="up" outroRange={[0.85, 0.95]} />
        </div>

        {/* Background Image Container */}
        <motion.div 
          style={{ 
            width: widthImage, 
            height: heightImage, 
            borderRadius: borderRadiusImage,
          }}
          className="relative overflow-hidden shadow-2xl z-10"
        >
          <img 
            src="https://lh3.googleusercontent.com/d/1V0vX6vjvMHN6U1DkmcqCMpy_vu9DE-Pe" 
            alt="Rene Architect - Premium Modern Architecture Design" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* Hero Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none text-white">
          <div className="flex flex-col items-center justify-center w-full drop-shadow-lg mt-8 md:mt-12">
            
            <div className="w-full flex justify-center">
              <StaggeredFallingText text="Architecture" progress={smoothProgress} startIndex={0} />
            </div>
            
            <div className="w-full flex flex-col items-center justify-center">
              <div className="mb-8 md:mb-12">
                <StaggeredFallingText text="Redefined" progress={smoothProgress} startIndex={0} />
              </div>

              {/* CTA Buttons */}
              <motion.div 
                style={{ 
                  opacity: opacityStatic,
                  y: useTransform(smoothProgress, [0, 0.15], ["0px", "50px"])
                }} 
                className="flex flex-col md:flex-row gap-6 pointer-events-auto"
              >
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-white text-black text-sm font-bold tracking-[0.15em] uppercase rounded-full hover:bg-gray-200 transition-colors duration-300"
                >
                  Book a Meeting
                </button>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-white/10 border border-white/30 text-white text-sm font-bold tracking-[0.15em] uppercase rounded-full hover:bg-white/20 transition-all duration-300 backdrop-blur-md shadow-lg"
                >
                  Projects
                </button>
              </motion.div>
            </div>
          </div>
          
          <motion.div 
            style={{ opacity: opacityStatic }}
            className="absolute bottom-6 md:bottom-8 text-white/80 text-sm uppercase tracking-[0.2em] font-medium mix-blend-difference"
          >
            Scroll to Explore
          </motion.div>

          {/* Social Media Icons */}
          <motion.div 
            style={{ opacity: opacityStatic }}
            className="absolute bottom-6 md:bottom-8 right-6 md:right-8 flex flex-col gap-6 pointer-events-auto z-30 mix-blend-difference"
          >
            {socialLinks.map(({ Icon, href }, i) => (
              <a 
                key={i} 
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-white hover:text-gray-300 transition-colors duration-300"
              >
                <Icon size={24} strokeWidth={1.5} />
              </a>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}

function StaggeredFallingText({ text, progress, startIndex = 0 }: { text: string, progress: MotionValue<number>, startIndex?: number }) {
  const chars = text.split("");
  return (
    <h1 className="flex text-[12vw] md:text-[11vw] leading-[0.9] font-light tracking-tight text-center uppercase whitespace-nowrap">
      {chars.map((char, i) => (
        <FallingLetter key={i} char={char} index={startIndex + i} progress={progress} />
      ))}
    </h1>
  );
}

function ScrollRevealText({ text, progress, range, direction = "up", outroRange }: { text: string, progress: MotionValue<number>, range: [number, number], direction?: "up" | "down", outroRange?: [number, number] }) {
  const chars = text.split("");
  const step = (range[1] - range[0]) / chars.length;
  
  return (
    <h2 className="flex text-[15vw] md:text-[12vw] leading-[0.85] font-normal tracking-tight uppercase text-black">
      {chars.map((char, i) => {
        const start = range[0] + i * step * 0.5; // Stagger
        const end = start + (range[1] - range[0]) * 0.5;
        
        // Intro animation
        const initialY = direction === "up" ? "100%" : "-100%";
        const introY = useTransform(progress, [start, end], [initialY, "0%"]);
        
        // Outro animation
        const outroStart = outroRange ? outroRange[0] + i * ((outroRange[1] - outroRange[0]) / chars.length) * 0.5 : 1;
        const outroEnd = outroRange ? outroStart + (outroRange[1] - outroRange[0]) * 0.5 : 1;
        const outroY = useTransform(progress, [outroStart, outroEnd], ["0%", direction === "up" ? "100%" : "-100%"]);
        
        // Combine intro and outro
        const y = useTransform(progress, (v) => {
          if (outroRange && v >= outroRange[0]) {
            return outroY.get();
          }
          return introY.get();
        });

        return (
          <span key={i} className="overflow-hidden inline-block pb-2">
            <motion.span style={{ y, display: 'inline-block', whiteSpace: 'pre' }}>
              {char}
            </motion.span>
          </span>
        );
      })}
    </h2>
  );
}

function FallingLetter({ char, index, progress }: { char: string, index: number, progress: MotionValue<number>, key?: number }) {
  // Stagger the start time based on the letter's index
  const start = index * 0.015; 
  const end = start + 0.3; // Adjusted for 400vh

  // Letters drop straight down and fade out smoothly
  const y = useTransform(progress, [start, end], ["0vh", "100vh"]);
  const opacity = useTransform(progress, [start, end], [1, 0]);

  return (
    <motion.span style={{ y, opacity, display: 'inline-block', whiteSpace: 'pre' }}>
      {char}
    </motion.span>
  );
}
