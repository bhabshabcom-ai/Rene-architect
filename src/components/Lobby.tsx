import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

import SplitText from '@/components/SplitText';

import { AnimatedText } from '@/components/ui/animated-underline-text-one';

import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

interface LobbyProps {
  onComplete: () => void;
}

export default function Lobby({ onComplete }: LobbyProps) {
  const [isExiting, setIsExiting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleEnableAudio = () => {
    window.dispatchEvent(new CustomEvent('start-music'));
    setIsExiting(true);
    setTimeout(onComplete, 1200);
  };

  return (
    <motion.div 
      className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#0C2833]"
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      {/* Subtle Background Elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5, delay: 0.5, ease: "easeOut" }}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        <ShaderGradientCanvas
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          pixelDensity={isMobile ? 1 : 1.5}
          fov={45}
        >
          <ShaderGradient
            animate="on"
            brightness={0.8}
            cAzimuthAngle={270}
            cDistance={0.5}
            cPolarAngle={180}
            cameraZoom={15.1}
            color1="#0C2833"
            color2="#0F52BA"
            color3="#A6C5D7"
            destination="onCanvas"
            embedMode="off"
            envPreset="city"
            format="gif"
            fov={45}
            frameRate={isMobile ? 8 : 10}
            gizmoHelper="hide"
            grain={isMobile ? "off" : "on"}
            lightType="env"
            pixelDensity={isMobile ? 0.8 : 1}
            positionX={-0.1}
            positionY={0}
            positionZ={0}
            range="disabled"
            rangeEnd={40}
            rangeStart={0}
            reflection={0.4}
            rotationX={0}
            rotationY={130}
            rotationZ={70}
            shader="defaults"
            type="sphere"
            uAmplitude={3.2}
            uDensity={0.8}
            uFrequency={5.5}
            uSpeed={0.3}
            uStrength={0.3}
            uTime={0}
            wireframe={false}
          />
        </ShaderGradientCanvas>
        
        {/* Minimal Architectural Lines */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white/5" />
      </motion.div>
      
      <AnimatePresence mode="wait">
        {!isExiting && (
          <motion.div
            key="lobby-content"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full flex items-center justify-center px-6"
          >
            {/* Center Content - Breathable Layout */}
            <div className="relative z-10 flex flex-col items-center text-center max-w-7xl">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center mb-24"
              >
                <h2 className="text-[10px] md:text-[12px] uppercase text-white/90 block font-montserrat font-medium tracking-[0.5em] md:tracking-[0.8em] mb-12 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] m-0 p-0">
                  Architectural Excellence
                </h2>
                
                <SplitText
                  text="Rene Architect"
                  className="text-white text-4xl md:text-6xl lg:text-7xl font-normal tracking-[0.05em] uppercase font-lora leading-tight text-center max-w-[90vw] break-words bg-gradient-to-b from-white via-white/90 to-white/60 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(255,255,255,0.1)]"
                  delay={50}
                  duration={1.25}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="center"
                  tag="h1"
                  onLetterAnimationComplete={() => {}}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 1.2 }}
                className="relative"
              >
                <motion.button
                  onClick={handleEnableAudio}
                  whileHover={{ 
                    scale: 1.02, 
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -2px 4px rgba(255,255,255,0.1), 0 12px 40px rgba(0,0,0,0.3)'
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative px-6 py-3 md:px-10 md:py-4 bg-white/10 backdrop-blur-3xl backdrop-saturate-[1.5] border border-white/20 rounded-full cursor-pointer shadow-[inset_0_1px_2px_rgba(255,255,255,0.4),inset_0_-1px_2px_rgba(255,255,255,0.1),0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-500 overflow-hidden"
                >
                  {/* Natural Fluid Glass Edge Reflection */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-transparent to-black/10 pointer-events-none" />

                  <div className="relative z-40 flex items-center gap-2 md:gap-4">
                    <AnimatedText 
                      text="Enable Audio"
                      textClassName="text-white text-[11px] md:text-[13px] uppercase tracking-[0.4em] md:tracking-[0.6em] font-medium pl-[0.4em] md:pl-[0.6em] m-0 p-0"
                      className="!gap-0"
                      underlineClassName="text-white/50 !w-[154px] md:!w-[213px] !h-[16px] !-ml-[9px] md:!-ml-[2px] md:!-mr-[3px] !-mt-[10px] md:!-mt-[7px] md:!-mb-[1px] !-bottom-2 md:!-bottom-3"
                    />
                    <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-white/50 group-hover:text-white group-hover:translate-x-2 transition-all duration-500" />
                  </div>
                </motion.button>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 2.5 }}
                  className="absolute -bottom-14 left-0 w-full text-center"
                >
                  <span className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] md:tracking-[0.6em] text-white/90 font-montserrat font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                    Launch Full Experience
                  </span>
                </motion.div>
              </motion.div>
            </div>

            {/* Corner Accents - Minimal */}
            <div className="absolute top-16 left-16 w-10 h-10 border-t border-l border-white/5" />
            <div className="absolute bottom-16 right-16 w-10 h-10 border-b border-r border-white/5" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
