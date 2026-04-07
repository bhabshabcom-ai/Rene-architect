import { useEffect } from 'react';

export default function LiveFavicon() {
  useEffect(() => {
    // Create canvas for drawing the favicon
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Find or create favicon link element
    let link = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }

    let frame = 0;
    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, 32, 32);
      
      // Theme colors (Deep Blue #0a2530 and White)
      const primaryColor = '#0a2530';
      const accentColor = '#ffffff';

      // Draw background
      ctx.fillStyle = primaryColor;
      ctx.fillRect(0, 0, 32, 32);

      // Animation logic: Rotating "Sketch Brutalist" Geometric Shape
      ctx.save();
      ctx.translate(16, 16);
      
      // Jitter function for "sketch" feel
      const jitter = (amount = 1) => (Math.random() - 0.5) * amount;

      // Draw a "brutalist" geometric shape (overlapping squares/triangles)
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.5;
      ctx.lineJoin = 'miter';
      ctx.lineCap = 'butt';

      // Outer rotating square
      ctx.save();
      ctx.rotate((frame * 1.5 * Math.PI) / 180);
      
      const size = 8;
      // Draw multiple lines for the same edge to simulate "sketch"
      for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.moveTo(-size + jitter(), -size + jitter());
        ctx.lineTo(size + jitter(), -size + jitter());
        ctx.lineTo(size + jitter(), size + jitter());
        ctx.lineTo(-size + jitter(), size + jitter());
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Inner rotating triangle
      ctx.save();
      ctx.rotate(-(frame * 3 * Math.PI) / 180);
      ctx.beginPath();
      const tSize = 6;
      ctx.moveTo(0, -tSize + jitter());
      ctx.lineTo(tSize + jitter(), tSize + jitter());
      ctx.lineTo(-tSize + jitter(), tSize + jitter());
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Add a "brutalist" cross in the center
      ctx.beginPath();
      const crossSize = 3;
      ctx.moveTo(-crossSize, 0);
      ctx.lineTo(crossSize, 0);
      ctx.moveTo(0, -crossSize);
      ctx.lineTo(0, crossSize);
      ctx.stroke();

      ctx.restore();

      // Update favicon
      link.href = canvas.toDataURL('image/png');
      
      frame++;
      // ~12fps for that stop-motion sketch feel
      animationId = requestAnimationFrame(() => {
        setTimeout(draw, 80); 
      });
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return null; // This component doesn't render anything to the DOM
}
