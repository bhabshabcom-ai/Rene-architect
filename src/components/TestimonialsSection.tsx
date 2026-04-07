"use client";

import { TestimonialsCard } from "@/src/components/ui/testimonials-card";
import { motion } from "framer-motion";

const items = [
  {
    id: 1,
    title: "Tanvir Ahmed",
    description: "RENE Architects transformed our corporate headquarters into a masterpiece of modern minimalism. Their vision for sustainable workspace is revolutionary.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Zubayer Al-Mahmud",
    description: "The integration of natural light and organic flow in their residential projects is breathtaking. They truly understand the soul of a home.",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&h=800&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Ariful Islam",
    description: "Professionalism and artistic mastery in every blueprint. RENE Architects defines the new standard for luxury architecture in South Asia.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&h=800&fit=crop&q=80",
  },
  {
    id: 4,
    title: "Kamal Hossain",
    description: "Their design philosophy resonates with the modern entrepreneur. A perfect blend of structural integrity and aesthetic grace.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=800&fit=crop&q=80",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Background Blending Gradients */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[#0a2530] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
      
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7ac8d6]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.8em] text-[#7ac8d6] mb-4 font-medium"
          >
            Voices of Excellence
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl font-light tracking-tighter text-white text-center max-w-4xl leading-[0.9]"
          >
            Trusted by <span className="font-medium">Industry Leaders</span> <br/>
            <span className="italic font-serif opacity-40">Defining the Future</span>
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          <TestimonialsCard 
            items={items} 
            width={800} 
            autoPlay={true} 
            autoPlayInterval={5000}
            className="dark"
          />
        </motion.div>
      </div>
    </section>
  );
}
