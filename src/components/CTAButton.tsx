import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CTAButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export default function CTAButton({ text, onClick, className = "", variant = 'primary' }: CTAButtonProps) {
  const isPrimary = variant === 'primary';

  // Claymorphism styles based on variant
  const baseStyles = isPrimary
    ? 'bg-[#e0e5ec] text-gray-800 shadow-[8px_8px_16px_rgba(0,0,0,0.1),-8px_-8px_16px_rgba(255,255,255,0.8),inset_2px_2px_5px_rgba(255,255,255,0.8),inset_-3px_-3px_7px_rgba(0,0,0,0.1)]'
    : 'bg-[#15303d] text-white shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05),inset_2px_2px_6px_rgba(255,255,255,0.15),inset_-3px_-3px_7px_rgba(0,0,0,0.4)]';

  const tapShadow = isPrimary
    ? 'inset 4px 4px 8px rgba(0,0,0,0.1), inset -4px -4px 8px rgba(255,255,255,0.8)'
    : 'inset 4px 4px 8px rgba(0,0,0,0.5), inset -4px -4px 8px rgba(255,255,255,0.05)';

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ 
        scale: 0.97, 
        boxShadow: tapShadow 
      }}
      className={`relative flex items-center justify-center gap-4 px-10 py-5 rounded-full font-bold uppercase tracking-[0.2em] transition-all duration-300 border ${isPrimary ? 'border-white/50' : 'border-white/5'} ${baseStyles} ${className}`}
    >
      <span className="relative z-10 text-sm">{text}</span>
      <motion.div
        initial={{ x: 0 }}
        whileHover={{ x: 5 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowRight className="w-5 h-5 relative z-10" />
      </motion.div>
    </motion.button>
  );
}
