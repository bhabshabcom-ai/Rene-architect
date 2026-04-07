import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Philosophy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["50%", "-50%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-50%", "50%"]);

  return (
    <section ref={containerRef} className="relative py-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div style={{ x: x1 }} className="whitespace-nowrap flex justify-end">
          <h2 className="text-[15vw] leading-none font-black tracking-tighter uppercase text-black">
            We Design
          </h2>
        </motion.div>
        
        <div className="my-16 h-[50vh] w-full md:w-2/3 mx-auto overflow-hidden rounded-3xl">
          <motion.img 
            style={{ scale: useTransform(scrollYProgress, [0, 1], [1.2, 1]) }}
            src="https://lh3.googleusercontent.com/d/18deFXbP3Cotgx_7QAnDA780oXK7geKtL"
            alt="Rene Architect - Biophilic Architecture Design"
            className="w-full h-full object-cover"
          />
        </div>

        <motion.div style={{ x: x2 }} className="whitespace-nowrap">
          <h2 className="text-[15vw] leading-none font-black tracking-tighter uppercase text-black">
            We Build
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
