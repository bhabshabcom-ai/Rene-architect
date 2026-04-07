import { useEffect, ReactNode } from 'react';

declare global {
  interface Window {
    Lenis: any;
    lenis: any;
    gsap: any;
    ScrollTrigger: any;
  }
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (!window.Lenis || !window.gsap || !window.ScrollTrigger) return;

    // Initialize Lenis with requested config
    const lenis = new window.Lenis({
      lerp: 0.08,
      wheelMultiplier: 1,
      smoothTouch: false,
    });
    window.lenis = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', window.ScrollTrigger.update);

    // Add Lenis's requestAnimationFrame (raf) to GSAP's ticker
    window.gsap.ticker.add((time: number) => {
      lenis.raf(time * 1000);
    });

    // Turn off GSAP's lag smoothing to prevent conflicts with Lenis
    window.gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      window.gsap.ticker.remove((time: number) => lenis.raf(time * 1000));
    };
  }, []);

  return <>{children}</>;
}
