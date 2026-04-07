import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Magnetic from './Magnetic';

const FooterLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="group relative inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-500 overflow-hidden py-1">
    <span className="relative z-10 text-lg md:text-xl font-light tracking-wide">{children}</span>
    <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-4 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500 ease-out" />
    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
  </a>
);

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Parallax effect: Footer moves up slightly as it comes into view
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);

  // Mouse Glow Effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <footer 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="bg-[#051218] text-white relative z-0 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/d/1JMzByrZJqWpFiA42jH_VLXfALCHZ348c" 
          alt="Rene Architect - Premium Architectural Design Studio" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Dark overlay to ensure text is readable, but light enough to see the image */}
        <div className="absolute inset-0 bg-[#051218]/60" />
      </div>

      {/* Gradient Blend from Gallery (Moved to z-0 so it doesn't cover text, made taller and smoother) */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent z-0 pointer-events-none" />

      {/* Mouse Glow */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 opacity-50"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.04), transparent 40%)`
        }}
      />

      <motion.div style={{ y }} className="relative z-10 pt-64 pb-12 px-6 md:px-16 max-w-7xl mx-auto min-h-[80vh] flex flex-col justify-between">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <img 
                src="https://lh3.googleusercontent.com/d/11Qz60FTSjMZFT6sslpSbqueZMSbDhjoW" 
                alt="Rene Architect Logo" 
                className="h-20 object-contain invert brightness-0 mb-12"
              />
              <h2 className="text-3xl md:text-5xl font-light leading-tight tracking-tight max-w-2xl text-gray-200">
                Shaping the future of <span className="italic font-serif text-white">architecture</span> through progressive and ethical design.
              </h2>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-5 lg:col-start-8 grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact */}
            <div className="flex flex-col gap-6">
              <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-gray-500 mb-4">Contact</h3>
              <div className="flex flex-col gap-4 items-start">
                <FooterLink href="mailto:renearchitects@gmail.com">Email Us</FooterLink>
                <FooterLink href="tel:+8801521488020">Call Us</FooterLink>
              </div>
              <div className="mt-8 text-gray-400 font-light leading-relaxed">
                O R Nizam, 5 No Road,<br />
                Dakhin Hawa,<br />
                Chattogram – 4000,<br />
                Bangladesh
              </div>
            </div>

            {/* Social */}
            <div className="flex flex-col gap-6">
              <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-gray-500 mb-4">Social</h3>
              <div className="flex flex-col gap-4 items-start">
                <Magnetic strength={30}>
                  <div><FooterLink href="https://www.facebook.com/renearchitects/">Facebook</FooterLink></div>
                </Magnetic>
                <Magnetic strength={30}>
                  <div><FooterLink href="https://www.instagram.com/renearchitects/">Instagram</FooterLink></div>
                </Magnetic>
                <Magnetic strength={30}>
                  <div><FooterLink href="https://bd.linkedin.com/company/renearchitects">LinkedIn</FooterLink></div>
                </Magnetic>
                <Magnetic strength={30}>
                  <div><FooterLink href="https://www.behance.net/renearchitects">Behance</FooterLink></div>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section with Massive Text */}
        <div className="mt-32 relative flex flex-col items-center justify-end w-full">
          {/* Massive Text Background */}
          <div className="text-[22vw] leading-[0.75] font-black tracking-tighter text-white/5 select-none pointer-events-none w-full text-center">
            RENE
          </div>
          
          {/* Copyright Bar */}
          <div className="absolute bottom-0 w-full flex flex-col md:flex-row justify-between items-center text-xs tracking-widest uppercase text-gray-500 border-t border-white/10 pt-6 pb-2">
            <p>© {new Date().getFullYear()} Rene Architect</p>
            <p className="mt-4 md:mt-0">Led by Kazi Fahim Nasir</p>
          </div>
        </div>

      </motion.div>
    </footer>
  );
}
