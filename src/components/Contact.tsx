import React, { useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

const LiquidImage = ({ src, alt }: { src: string; alt: string }) => {
  const filterId = React.useId().replace(/:/g, '');
  const scale = useSpring(0, { stiffness: 30, damping: 10 });
  
  return (
    <div 
      className="relative overflow-hidden w-full h-full rounded-2xl group cursor-pointer"
      onMouseEnter={() => scale.set(35)}
      onMouseLeave={() => scale.set(0)}
    >
      <svg className="absolute w-0 h-0">
        <filter id={`liquid-${filterId}`}>
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.01 0.02" 
            numOctaves="3" 
            result="noise" 
          >
            <animate 
              attributeName="baseFrequency" 
              dur="15s" 
              values="0.01 0.02; 0.02 0.01; 0.01 0.02" 
              repeatCount="indefinite" 
            />
          </feTurbulence>
          <motion.feDisplacementMap 
            in="SourceGraphic" 
            in2="noise" 
            scale={scale} 
            xChannelSelector="R" 
            yChannelSelector="G" 
          />
        </filter>
      </svg>
      <motion.img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        style={{ filter: `url(#liquid-${filterId})` }}
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-[#051218]/20 group-hover:bg-transparent transition-colors duration-700" />
    </div>
  );
};

export default function Contact() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [wannaBuild, setWannaBuild] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const data = {
        Name: name,
        Email: email,
        WannaBuild: wannaBuild,
        Rating: rating,
        Message: message,
        Source: "Rene Architect website"
      };
      const response = await fetch('https://n8n-8psq.srv1434718.hstgr.cloud/webhook/Feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        setRating(0);
        setWannaBuild(null);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#051218] text-white py-24 px-6 md:px-16 relative z-10 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#cda25b] text-sm md:text-base font-bold tracking-[0.4em] uppercase mb-6"
          >
            Share Your Thoughts
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-light tracking-tight"
          >
            LEAVE A <span className="font-playfair italic text-[#cda25b]">feedback</span>
          </motion.h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 bg-[#08151c] rounded-[2.5rem] p-10 md:p-16 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          
          {/* Left: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[450px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <LiquidImage 
              src="https://lh3.googleusercontent.com/d/1RpJnJMAqHNz-7pz-e4EmXaMx3fQRyxpM" 
              alt="Rene Architect - Modern Architecture Building Design" 
            />
          </motion.div>

          {/* Right: Form */}
          <div className="flex flex-col justify-center lg:pl-8">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-light tracking-wider mb-16 uppercase text-white/90"
            >
              Review Our Site
            </motion.h3>

            <form className="space-y-12" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative group">
                  <label className="block text-xs font-bold tracking-[0.2em] text-[#cda25b] uppercase mb-3 transition-colors group-focus-within:text-white">
                    Name *
                  </label>
                  <motion.input 
                    whileFocus={{ scale: 1.01 }}
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent border-b-2 border-white/20 pb-4 text-xl text-white placeholder-white/40 focus:outline-none focus:border-[#cda25b] transition-all duration-500 rounded-none font-light"
                  />
                </div>
                <div className="relative group">
                  <label className="block text-xs font-bold tracking-[0.2em] text-[#cda25b] uppercase mb-3 transition-colors group-focus-within:text-white">
                    Email *
                  </label>
                  <motion.input 
                    whileFocus={{ scale: 1.01 }}
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-b-2 border-white/20 pb-4 text-xl text-white placeholder-white/40 focus:outline-none focus:border-[#cda25b] transition-all duration-500 rounded-none font-light"
                  />
                </div>
              </div>

              {/* Wanna Build Yours? */}
              <div className="space-y-6">
                <label className="block text-xs font-bold tracking-[0.2em] text-[#cda25b] uppercase">
                  Wanna build yours? *
                </label>
                <div className="flex gap-6">
                  {['yes', 'no'].map((option) => (
                    <motion.button 
                      key={option}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setWannaBuild(option)}
                      className={`flex-1 py-4 text-sm font-bold tracking-[0.3em] uppercase border-2 transition-all duration-500 rounded-xl ${
                        wannaBuild === option 
                          ? 'bg-[#cda25b] border-[#cda25b] text-[#051218] shadow-[0_0_20px_rgba(205,162,91,0.4)]' 
                          : 'bg-transparent border-white/10 text-white/50 hover:border-[#cda25b]/50 hover:text-white'
                      }`}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Rate Your Experience */}
              <div className="space-y-6">
                <label className="block text-xs font-bold tracking-[0.2em] text-[#cda25b] uppercase">
                  Rate your experience
                </label>
                <div className="flex gap-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      type="button"
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="focus:outline-none relative"
                    >
                      <Star 
                        className={`w-10 h-10 transition-all duration-300 ${
                          star <= (hoverRating || rating)
                            ? 'fill-[#cda25b] text-[#cda25b] drop-shadow-[0_0_10px_rgba(205,162,91,0.8)]'
                            : 'text-white/20'
                        }`}
                      />
                      {star <= rating && (
                        <motion.div 
                          layoutId="star-glow"
                          className="absolute inset-0 bg-[#cda25b]/20 blur-xl rounded-full -z-10"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="relative group">
                <label className="block text-xs font-bold tracking-[0.2em] text-[#cda25b] uppercase mb-3 transition-colors group-focus-within:text-white">
                  Message
                </label>
                <motion.textarea 
                  whileFocus={{ scale: 1.01 }}
                  placeholder="How can we refine your experience here?" 
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-white/20 pb-4 text-xl text-white placeholder-white/40 focus:outline-none focus:border-[#cda25b] transition-all duration-500 resize-none rounded-none font-light"
                />
              </div>

              <div>
                <motion.button 
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ x: 10 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-6 text-[#cda25b] text-sm md:text-base font-bold tracking-[0.4em] uppercase mt-12 hover:text-white transition-colors duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <div className="w-12 h-[2px] bg-[#cda25b] group-hover:bg-white transition-colors duration-500" />
                  <ArrowRight className="w-6 h-6 transform transition-transform duration-500" />
                </motion.button>
                
                {submitStatus === 'success' && (
                  <p className="mt-4 text-green-400 text-sm tracking-widest uppercase">Message sent successfully!</p>
                )}
                {submitStatus === 'error' && (
                  <p className="mt-4 text-red-400 text-sm tracking-widest uppercase">Failed to send message. Please try again.</p>
                )}
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
