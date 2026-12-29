import { useEffect, useRef } from 'react';

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  isSpark: boolean;
}

export function EmberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.5 };
    const particles: EmberParticle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticle = (initial = false): EmberParticle => {
      const isSpark = Math.random() > 0.72;
      const maxLife = 120 + Math.random() * 140;
      return {
        x: Math.random() * (width || 1200),
        y: initial ? Math.random() * (height || 800) : (height || 800) + 12,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -(0.35 + Math.random() * (isSpark ? 1.1 : 0.65)),
        radius: isSpark ? 1.1 + Math.random() * 1.4 : 1.8 + Math.random() * 2.2,
        alpha: 0.25 + Math.random() * 0.55,
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
        isSpark,
      };
    };

    resize();
    const count = width < 640 ? 24 : 44;
    for (let i = 0; i < count; i++) {
      particles.push(createParticle(true));
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!width || !height) return;
      pointer.x = event.clientX / width;
      pointer.y = event.clientY / height;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += 1;
        p.x += p.vx + (pointer.x - 0.5) * 0.22;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
        const currentAlpha = Math.max(0, p.alpha * fade);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isSpark
          ? `rgba(255, 168, 130, ${currentAlpha})`
          : `rgba(255, 82, 42, ${currentAlpha})`;
        ctx.fill();

        if (p.life >= p.maxLife || p.y < -20) {
          particles[i] = createParticle(false);
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
