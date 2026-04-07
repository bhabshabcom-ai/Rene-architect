import {
  useRef,
} from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface ScrollExpandMediaProps {
  mediaType?: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
}

const ScrollExpandMedia = ({
  mediaType = 'video',
  mediaSrc,
  posterSrc,
  bgImageSrc,
}: ScrollExpandMediaProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress through the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map progress to various properties
  // Expansion happens in the first 60% of the scroll
  // The remaining 40% acts as a "scroll lock" where the video stays full-screen
  const expansionProgress = useTransform(smoothProgress, [0, 0.6], [0, 1]);
  
  const mediaWidth = useTransform(expansionProgress, [0, 1], ["300px", "100vw"]);
  const mediaHeight = useTransform(expansionProgress, [0, 1], ["400px", "100vh"]);
  const mediaRadius = useTransform(expansionProgress, [0, 0.9], ["24px", "0px"]);
  
  const bgOpacity = useTransform(expansionProgress, [0, 0.4], [1, 0]);

  // Dynamic Text Overlays
  // Text 1: Appears early in the left hemisphere
  const text1Opacity = useTransform(smoothProgress, [0.05, 0.15, 0.35, 0.45], [0, 1, 1, 0]);
  const text1Y = useTransform(smoothProgress, [0.05, 0.15], [20, 0]);
  
  // Text 2: Appears late in the right hemisphere (during scroll lock)
  const text2Opacity = useTransform(smoothProgress, [0.65, 0.75, 0.9, 0.95], [0, 1, 1, 0]);
  const text2Y = useTransform(smoothProgress, [0.65, 0.75], [20, 0]);

  // Final transition to next section (Stats)
  // We fade in the next section's background color (#7b75c4) at the very end
  const finalTransitionOpacity = useTransform(smoothProgress, [0.92, 0.98], [0, 1]);
  const videoScale = useTransform(smoothProgress, [0.92, 1], [1, 0.95]);

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        
        {/* Final Transition Overlay (Blends into Stats section) */}
        <motion.div 
          style={{ opacity: finalTransitionOpacity }}
          className="absolute inset-0 z-50 bg-[#7b75c4] pointer-events-none"
        />

        {/* Background Image */}
        <motion.div 
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 z-0"
        >
          <img
            src={bgImageSrc}
            alt="Rene Architect - Architectural Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* Storytelling Text 1 - Left Hemisphere */}
        <motion.div 
          style={{ opacity: text1Opacity, y: text1Y }}
          className="absolute left-12 top-1/4 z-20 max-w-md pointer-events-none"
        >
          <h3 className="text-white font-sans text-sm tracking-[0.4em] uppercase mb-4 opacity-60">
            Defining the Horizon
          </h3>
          <p className="text-white font-sans text-3xl md:text-4xl font-light leading-tight tracking-tight">
            Engineering <span className="italic font-serif">bold perspectives</span> that transform the <span className="font-medium">urban fabric</span> into a living legacy.
          </p>
        </motion.div>

        {/* Storytelling Text 2 - Right Hemisphere */}
        <motion.div 
          style={{ opacity: text2Opacity, y: text2Y }}
          className="absolute right-12 bottom-1/4 z-20 max-w-md text-right pointer-events-none"
        >
          <h3 className="text-white font-sans text-sm tracking-[0.4em] uppercase mb-4 opacity-60">
            Spatial Intelligence
          </h3>
          <p className="text-white font-sans text-3xl md:text-4xl font-light leading-tight tracking-tight">
            From <span className="font-medium">monumental facades</span> to <span className="italic font-serif">refined interiors</span>, we craft the future of human interaction.
          </p>
        </motion.div>

        {/* Media Container */}
        <div className="relative w-full h-full flex items-center justify-center z-10">
          <motion.div
            style={{
              width: mediaWidth,
              height: mediaHeight,
              borderRadius: mediaRadius,
              scale: videoScale,
            }}
            className="relative overflow-hidden shadow-2xl"
          >
            {mediaType === 'video' ? (
              <video
                src={mediaSrc}
                poster={posterSrc}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={mediaSrc}
                alt="Rene Architect - Architectural Media"
                className="w-full h-full object-cover"
              />
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ScrollExpandMedia;
