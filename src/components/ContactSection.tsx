import { motion } from 'motion/react';
import { Mail, Phone, ArrowRight } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-16 md:py-32 bg-[#050505] overflow-hidden">
      {/* Cinematic Gradient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(10,37,48,0.6)_0%,transparent_60%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(197,160,89,0.05)_0%,transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-20"
        >
          <span className="text-xs md:text-sm uppercase tracking-[0.4em] text-[#C5A059] mb-4 block font-medium">
            Get In Touch
          </span>
          <h2 className="text-white text-3xl md:text-5xl font-extralight tracking-tight uppercase font-outfit">
            Start Your <span className="text-shiny-gold font-cursive lowercase text-4xl md:text-6xl">project</span>
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative rounded-2xl overflow-hidden border border-[#C5A059]/10 shadow-2xl bg-[#0a2530]/30 backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5">
            
            {/* Left Side: Image */}
            <div className="relative h-64 lg:h-auto lg:col-span-2 overflow-hidden border-b lg:border-b-0 lg:border-r border-white/5">
              <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#050505]/40 to-transparent lg:to-[#0a2530]/90 z-10" />
              <img 
                src="https://lh3.googleusercontent.com/d/1RpJnJMAqHNz-7pz-e4EmXaMx3fQRyxpM" 
                alt="Rene Architect - Contact Our Architectural Design Team" 
                className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Side: Contact Form & Info */}
            <div className="p-8 md:p-16 lg:col-span-3 relative z-20 flex flex-col justify-center bg-gradient-to-br from-[#0a2530]/40 to-[#050505]/80">
              <h3 className="text-xl md:text-2xl text-white font-light tracking-widest uppercase mb-8 md:mb-10">
                Inquiries
              </h3>
              
              <form className="space-y-6 md:space-y-8 mb-12 md:mb-16" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-white/10 pb-3 text-white focus:outline-none focus:border-[#C5A059] transition-colors font-light text-sm"
                      placeholder="Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Email</label>
                    <input 
                      type="email" 
                      className="w-full bg-transparent border-b border-white/10 pb-3 text-white focus:outline-none focus:border-[#C5A059] transition-colors font-light text-sm"
                      placeholder="Email"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Message</label>
                  <textarea 
                    rows={1}
                    className="w-full bg-transparent border-b border-white/10 pb-3 text-white focus:outline-none focus:border-[#C5A059] transition-colors font-light resize-none text-sm"
                    placeholder="Message..."
                  />
                </div>
                <button className="group flex items-center gap-4 text-[#C5A059] text-xs uppercase tracking-[0.3em] font-medium pt-4 hover:text-white transition-colors">
                  Send Message
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10 border-t border-white/5">
                <div>
                  <div className="flex items-center gap-3 text-[#C5A059] mb-3">
                    <Mail className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-[0.2em]">Email</span>
                  </div>
                  <a href="mailto:renearchitects@gmail.com" className="text-gray-300 text-sm font-light hover:text-white transition-colors">
                    renearchitects@gmail.com
                  </a>
                </div>
                <div>
                  <div className="flex items-center gap-3 text-[#C5A059] mb-3">
                    <Phone className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-[0.2em]">Phone</span>
                  </div>
                  <a href="tel:+8801521488020" className="text-gray-300 text-sm font-light hover:text-white transition-colors">
                    +880 1521 488020
                  </a>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
