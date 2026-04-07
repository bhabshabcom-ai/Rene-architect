"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/src/utils/cn";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface TestimonialItem {
  id: string | number;
  title: string;
  description: string;
  image: string;
}

interface TestimonialsCardProps {
  items: TestimonialItem[];
  className?: string;
  width?: number;
  showNavigation?: boolean;
  showCounter?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export function TestimonialsCard({
  items,
  className,
  width = 400,
  showNavigation = true,
  showCounter = true,
  autoPlay = false,
  autoPlayInterval = 3000,
}: TestimonialsCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const activeItem = items[activeIndex];

  React.useEffect(() => {
    if (!autoPlay || items.length <= 1) return;
    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, items.length]);

  const handleNext = () => {
    if (activeIndex < items.length - 1) {
      setDirection(1);
      setActiveIndex(activeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setDirection(-1);
      setActiveIndex(activeIndex - 1);
    }
  };

  const rotations = useMemo(() => [4, -2, -9, 7], []);

  if (!items || items.length === 0) return null;

  return (
    <div className={cn("flex items-center justify-center p-2 md:p-8", className)}>
      <div
        className="relative grid grid-cols-[100px_1fr] md:grid-cols-[1fr_1fr] gap-x-4 md:gap-x-8 gap-y-2 w-full"
        style={{ perspective: "1400px", maxWidth: `${width}px` }}
      >
        {showCounter && (
          <div className="col-start-2 row-start-1 text-right font-mono text-[10px] uppercase tracking-[0.3em] text-white/20">
            {activeIndex + 1} / {items.length}
          </div>
        )}

        <div className="col-start-1 row-start-1 row-span-3 relative w-full aspect-square max-w-[400px] mx-auto">
          <AnimatePresence custom={direction}>
            {items.map((item, index) => {
              const isActive = index === activeIndex;
              const offset = index - activeIndex;
              return (
                <motion.div
                  key={item.id}
                  className="absolute inset-0 w-full h-full overflow-hidden border border-white/20 bg-white/5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-2xl md:rounded-[2.5rem]"
                  initial={{
                    x: offset * 15, y: Math.abs(offset) * 6,
                    z: -150 * Math.abs(offset),
                    scale: 0.85 - Math.abs(offset) * 0.04,
                    rotateZ: rotations[index % 4],
                    opacity: isActive ? 1 : 0.5,
                    zIndex: 10 - Math.abs(offset),
                  }}
                  animate={isActive ? {
                    x: [offset * 15, direction === 1 ? -100 : 100, 0],
                    y: [Math.abs(offset) * 6, -12, 0], 
                    z: [-200, 150, 250],
                    scale: [0.85, 1.05, 1],
                    rotateZ: [rotations[index % 4], -5, 0],
                    opacity: 1, zIndex: 100,
                  } : {
                    x: offset * 15, y: Math.abs(offset) * 6,
                    z: -150 * Math.abs(offset),
                    rotateZ: rotations[index % 4],
                    scale: 0.85 - Math.abs(offset) * 0.04,
                    opacity: 0.55, zIndex: 10 - Math.abs(offset),
                  }}
                  transition={isActive ? {
                    duration: 1.2, 
                    ease: [0.16, 1, 0.3, 1],
                    y: {
                      duration: 6,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut"
                    }
                  } : { duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img 
                    src={item.image} 
                    alt={`Rene Architect - ${item.title} Testimonial`} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="col-start-2 row-start-2 flex flex-col justify-center min-h-[80px] md:min-h-[120px] text-left">
          <AnimatePresence mode="wait">
            <motion.div key={activeItem.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-1 gap-1 md:gap-4"
            >
              <h3 className="text-[10px] md:text-2xl font-bold text-white tracking-tight leading-none">{activeItem.title}</h3>
              <p className="text-[9px] md:text-base text-white/50 leading-relaxed font-light line-clamp-4 md:line-clamp-none">{activeItem.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {showNavigation && items.length > 1 && (
          <div className="col-start-2 row-start-3 flex justify-start gap-2 md:gap-4 mt-2 md:mt-8">
            <button disabled={activeIndex === 0} onClick={handlePrev}
              className={cn("flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-all",
                activeIndex === 0 ? "opacity-20 cursor-not-allowed" : "hover:bg-white/10 hover:scale-105 active:scale-95"
              )}>
              <ArrowLeft className="w-3 h-3 md:w-5 md:h-5 text-white" />
            </button>
            <button disabled={activeIndex === items.length - 1} onClick={handleNext}
              className={cn("flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-all",
                activeIndex === items.length - 1 ? "opacity-20 cursor-not-allowed" : "hover:bg-white/10 hover:scale-105 active:scale-95"
              )}>
              <ArrowRight className="w-3 h-3 md:w-5 md:h-5 text-white" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TestimonialsCard;
