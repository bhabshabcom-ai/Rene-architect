import { motion } from 'motion/react';
import CTAButton from './CTAButton';

export default function IntegratedProcess() {
  return (
    <section className="py-24 bg-[#0a2530] text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-10 rounded-3xl border border-white/10 flex flex-col justify-between h-[400px] group hover:bg-white/10 transition-colors duration-500"
          >
            <div>
              <span className="text-xs font-mono opacity-40 uppercase tracking-widest">Stage 01</span>
              <h3 className="text-4xl font-black uppercase mt-4 tracking-tighter">Concept</h3>
            </div>
            <p className="text-gray-400 font-light leading-relaxed">
              We define the soul of the project, merging client vision with site potential to create a foundation for excellence.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 p-10 rounded-3xl border border-white/10 flex flex-col justify-between h-[400px] relative overflow-hidden group hover:bg-white/10 transition-colors duration-500"
          >
            <div className="relative z-10">
              <span className="text-xs font-mono opacity-40 uppercase tracking-widest">Stage 02</span>
              <h3 className="text-4xl font-black uppercase mt-4 tracking-tighter">Design</h3>
            </div>
            <p className="text-gray-400 font-light relative z-10 leading-relaxed">
              Architectural precision meets biophilic harmony. Every blueprint is a detailed map to a sustainable future.
            </p>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-500" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 rounded-3xl flex flex-col justify-between h-[400px] text-black group hover:bg-gray-100 transition-colors duration-500"
          >
            <div>
              <span className="text-xs font-mono opacity-40 uppercase tracking-widest">Stage 03</span>
              <h3 className="text-4xl font-black uppercase mt-4 tracking-tighter">Build</h3>
            </div>
            <p className="font-medium leading-relaxed">
              The final merge. Construction executed with the same passion and precision as the initial design phase.
            </p>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 p-12 bg-white/5 rounded-3xl border border-white/10 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <h4 className="text-2xl font-bold uppercase tracking-tight">Ready to start your journey?</h4>
          <CTAButton 
            text="Get In Touch"
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => {
                  const firstInput = contactSection.querySelector('input');
                  if (firstInput) {
                    firstInput.focus();
                  }
                }, 800);
              }
            }}
            variant="secondary"
          />
        </motion.div>
      </div>
    </section>
  );
}
