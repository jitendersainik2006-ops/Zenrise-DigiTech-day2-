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

interface SmokeWisp {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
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
    let isVisible = true;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.5 };
    const particles: EmberParticle[] = [];
    const smokeWisps: SmokeWisp[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticle = (initial = false): EmberParticle => {
      const isSpark = Math.random() > 0.68;
      const maxLife = 120 + Math.random() * 140;
      return {
        x: Math.random() * (width || 1200),
        y: initial ? Math.random() * (height || 800) : (height || 800) + 14,
        vx: (Math.random() - 0.5) * 0.48,
        vy: -(0.38 + Math.random() * (isSpark ? 1.15 : 0.68)),
        radius: isSpark ? 1.1 + Math.random() * 1.4 : 1.8 + Math.random() * 2.2,
        alpha: 0.25 + Math.random() * 0.55,
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
        isSpark,
      };
    };

    const createSmoke = (initial = false): SmokeWisp => {
      const maxLife = 240 + Math.random() * 180;
      return {
        x: (width || 1200) * (0.2 + Math.random() * 0.75),
        y: initial ? Math.random() * (height || 800) : (height || 800) + 60,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.18 + Math.random() * 0.28),
        radius: 55 + Math.random() * 90,
        alpha: 0.03 + Math.random() * 0.045,
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
      };
    };

    resize();
    const isMobile = width < 640;
    const emberCount = isMobile ? 22 : 42;
    const smokeCount = isMobile ? 5 : 9;

    for (let i = 0; i < emberCount; i++) particles.push(createParticle(true));
    for (let i = 0; i < smokeCount; i++) smokeWisps.push(createSmoke(true));

    const handlePointerMove = (event: PointerEvent) => {
      if (!width || !height) return;
      pointer.x = event.clientX / width;
      pointer.y = event.clientY / height;
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && animationFrameId === 0) {
          animationFrameId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(canvas);

    const render = () => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Soft cinematic smoke plumes
      for (let i = 0; i < smokeWisps.length; i++) {
        const s = smokeWisps[i];
        s.life += 1;
        s.x += s.vx + (pointer.x - 0.5) * 0.08;
        s.y += s.vy;
        s.radius += 0.12;

        const progress = s.life / s.maxLife;
        const fade = progress < 0.25 ? progress / 0.25 : 1 - (progress - 0.25) / 0.75;
        const currentAlpha = Math.max(0, s.alpha * fade);

        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius);
        grad.addColorStop(0, `rgba(255, 110, 72, ${currentAlpha})`);
        grad.addColorStop(0.55, `rgba(180, 180, 190, ${currentAlpha * 0.45})`);
        grad.addColorStop(1, 'rgba(20, 20, 20, 0)');

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        if (s.life >= s.maxLife || s.y < -s.radius) {
          smokeWisps[i] = createSmoke(false);
        }
      }

      // Glowing fire sparks and rising embers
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
          ? `rgba(255, 175, 130, ${currentAlpha})`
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
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      visibilityObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
