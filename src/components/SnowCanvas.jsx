import { useEffect, useRef } from 'react';

export default function SnowCanvas({ intensity = 48, showAurora = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakes = Array.from({ length: intensity }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.55,
      vx: (Math.random() - 0.5) * 0.4,
      vy: Math.random() * 0.72 + 0.25,
      alpha: Math.random() * 0.48 + 0.18,
      phase: Math.random() * Math.PI * 2,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let raf;
    let tick = 0;
    const draw = () => {
      tick += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Subtle northern lights ribbon across the upper sky
      if (showAurora) {
        const auroraGrad = ctx.createLinearGradient(0, 0, width, height * 0.45);
        auroraGrad.addColorStop(0, 'rgba(45, 111, 85, 0)');
        auroraGrad.addColorStop(0.28, 'rgba(56, 150, 118, 0.08)');
        auroraGrad.addColorStop(0.58, 'rgba(217, 177, 102, 0.06)');
        auroraGrad.addColorStop(0.85, 'rgba(45, 111, 85, 0.05)');
        auroraGrad.addColorStop(1, 'rgba(45, 111, 85, 0)');

        ctx.save();
        ctx.fillStyle = auroraGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let x = 0; x <= width; x += 60) {
          const y =
            115 +
            Math.sin(x * 0.0032 + tick * 1.1) * 44 +
            Math.cos(x * 0.0055 - tick * 0.7) * 24;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      for (const f of flakes) {
        f.x += f.vx + Math.sin(tick * 1.3 + f.phase) * 0.25;
        f.y += f.vy;
        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 240, 232, ${f.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity, showAurora]);

  return <canvas ref={canvasRef} className="snow-layer" aria-hidden="true" />;
}
