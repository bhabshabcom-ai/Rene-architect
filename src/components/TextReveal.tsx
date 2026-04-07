import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  threshold?: number;
}

export default function TextReveal({ children, className, delay = 0, threshold = 0.5 }: TextRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });
  
  const characters = children.split("");

  return (
    <div ref={ref} className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden>
        {characters.map((char, index) => (
          <motion.span
            key={index}
            initial={{ y: "100%" }}
            animate={isInView ? { y: "0%" } : { y: "100%" }}
            transition={{
              duration: 0.5,
              ease: [0.33, 1, 0.68, 1],
              delay: delay + index * 0.025,
            }}
            className="inline-block overflow-hidden"
            style={{ display: "inline-block", verticalAlign: "bottom" }}
          >
            <span className="inline-block pb-1">
              {char === " " ? "\u00A0" : char}
            </span>
          </motion.span>
        ))}
      </span>
    </div>
  );
}
