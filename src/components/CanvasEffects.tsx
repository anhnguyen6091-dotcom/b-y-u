import { useEffect, useRef } from 'react';
import { subscribeParticles } from '../utils/particleBus';

interface Snowflake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
}

interface GlowSpark {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  color: string;
}

interface RisingHeart {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  alpha: number;
  wobblePhase: number;
  wobbleSpeed: number;
  color: string;
  glow: string;
}

interface BurstHeart {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  gravity: number;
  rotation: number;
  vRot: number;
  color: string;
  glow: string;
}

const HEART_PALETTE = [
  { color: '#fb7185', glow: 'rgba(251, 113, 133, 0.75)' },
  { color: '#f43f5e', glow: 'rgba(244, 63, 94, 0.8)' },
  { color: '#fbcfe8', glow: 'rgba(251, 207, 232, 0.75)' },
  { color: '#e8b4a0', glow: 'rgba(232, 180, 160, 0.75)' },
  { color: '#fda4af', glow: 'rgba(253, 164, 175, 0.75)' },
];

const SPARK_COLORS = ['#fde68a', '#f9a8d4', '#e8b4a0', '#fff1f2'];

function drawHeartPath(ctx: CanvasRenderingContext2D, size: number): void {
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.1, -s * 0.45, -s * 1.15, -s * 0.25, -s * 1.0, s * 0.38);
  ctx.bezierCurveTo(-s * 0.88, s * 0.9, -s * 0.2, s * 1.15, 0, s * 1.38);
  ctx.bezierCurveTo(s * 0.2, s * 1.15, s * 0.88, s * 0.9, s * 1.0, s * 0.38);
  ctx.bezierCurveTo(s * 1.15, -s * 0.25, s * 0.1, -s * 0.45, 0, s * 0.35);
  ctx.closePath();
}

export function CanvasEffects({ enabled }: { enabled: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (!enabled) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobile = () => width < 768;
    const snowCount = isMobile() ? 55 : 95;
    const sparkCount = isMobile() ? 18 : 34;
    const risingHeartCount = isMobile() ? 12 : 22;

    const snowflakes: Snowflake[] = Array.from({ length: snowCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.8,
      vy: 24 + Math.random() * 44,
      vx: -8 + Math.random() * 16,
      alpha: 0.28 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
    }));

    const sparks: GlowSpark[] = Array.from({ length: sparkCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.4,
      vy: -12 - Math.random() * 18,
      vx: -6 + Math.random() * 12,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
    }));

    const createRisingHeart = (startAtBottom = false): RisingHeart => {
      const palette = HEART_PALETTE[Math.floor(Math.random() * HEART_PALETTE.length)];
      return {
        x: Math.random() * width,
        y: startAtBottom ? height + 20 + Math.random() * 80 : Math.random() * height,
        size: 7 + Math.random() * 12,
        vy: 26 + Math.random() * 38,
        vx: -8 + Math.random() * 16,
        alpha: 0.25 + Math.random() * 0.45,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 1.2 + Math.random() * 1.4,
        color: palette.color,
        glow: palette.glow,
      };
    };

    const risingHearts: RisingHeart[] = Array.from({ length: risingHeartCount }, () =>
      createRisingHeart(false),
    );

    const burstHearts: BurstHeart[] = [];

    const spawnBurst = (x: number, y: number, count: number, isFountain: boolean) => {
      if (prefersReducedMotion) return;
      const cap = 320;
      const particleCount = Math.min(count, cap - burstHearts.length);

      for (let i = 0; i < particleCount; i++) {
        const palette = HEART_PALETTE[Math.floor(Math.random() * HEART_PALETTE.length)];
        if (isFountain) {
          // Upward celebratory fountain + wide horizontal spread
          const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.95;
          const speed = 150 + Math.random() * 390;
          burstHearts.push({
            x: x + (Math.random() - 0.5) * 44,
            y: y + (Math.random() - 0.5) * 20,
            vx: Math.cos(spreadAngle) * speed,
            vy: Math.sin(spreadAngle) * speed - 40,
            size: 7 + Math.random() * 14,
            alpha: 0.95,
            decay: 0.24 + Math.random() * 0.22,
            gravity: 75 + Math.random() * 45,
            rotation: (Math.random() - 0.5) * 0.7,
            vRot: (Math.random() - 0.5) * 2.4,
            color: palette.color,
            glow: palette.glow,
          });
        } else {
          // Radial heart burst on click
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
          const speed = 75 + Math.random() * 165;
          burstHearts.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 35,
            size: 6 + Math.random() * 9,
            alpha: 0.95,
            decay: 0.75 + Math.random() * 0.45,
            gravity: 160,
            rotation: (Math.random() - 0.5) * 0.6,
            vRot: (Math.random() - 0.5) * 3,
            color: palette.color,
            glow: palette.glow,
          });
        }
      }
    };

    const unsubscribe = subscribeParticles((event) => {
      if (event.type === 'burst') {
        spawnBurst(event.x, event.y, event.count ?? 16, false);
      } else if (event.type === 'fountain') {
        spawnBurst(event.x, event.y, event.count ?? 200, true);
      }
    });

    const handlePointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY, 24, false);
    };

    let lastTrailAt = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (e.pointerType !== 'mouse' || now - lastTrailAt < 90) return;
      lastTrailAt = now;
      spawnBurst(e.clientX, e.clientY, 1, false);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        renderStaticFrame();
      } else {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    let rafId = 0;
    let lastTime = performance.now();

    const renderStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const flake of snowflakes) {
        ctx.fillStyle = `rgba(255, 245, 248, ${flake.alpha * 0.75})`;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const handleResize = () => {
      resize();
      if (prefersReducedMotion) renderStaticFrame();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (prefersReducedMotion) {
        renderStaticFrame();
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Snowflakes
      for (const flake of snowflakes) {
        flake.phase += dt * 1.4;
        flake.y += flake.vy * dt;
        flake.x += (flake.vx + Math.sin(flake.phase) * 14) * dt;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x < -10) flake.x = width + 10;
        if (flake.x > width + 10) flake.x = -10;

        ctx.fillStyle = `rgba(255, 247, 250, ${flake.alpha})`;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Glowing warm particles
      for (const spark of sparks) {
        spark.phase += dt * 2.2;
        spark.y += spark.vy * dt;
        spark.x += (spark.vx + Math.cos(spark.phase) * 8) * dt;

        if (spark.y < -12) {
          spark.y = height + 12;
          spark.x = Math.random() * width;
        }

        const pulse = 0.55 + 0.45 * Math.sin(spark.phase * 1.5);
        ctx.save();
        ctx.globalAlpha = spark.alpha * pulse;
        ctx.fillStyle = spark.color;
        ctx.shadowColor = spark.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Ambient rising glowing hearts
      for (let i = 0; i < risingHearts.length; i++) {
        const h = risingHearts[i];
        h.wobblePhase += dt * h.wobbleSpeed;
        h.y -= h.vy * dt;
        h.x += (h.vx + Math.sin(h.wobblePhase) * 18) * dt;

        if (h.y < -30) {
          risingHearts[i] = createRisingHeart(true);
          continue;
        }

        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(Math.sin(h.wobblePhase) * 0.16);
        ctx.globalAlpha = h.alpha;
        ctx.fillStyle = h.color;
        ctx.shadowColor = h.glow;
        ctx.shadowBlur = 12;
        drawHeartPath(ctx, h.size);
        ctx.fill();
        ctx.restore();
      }

      // 4. Interactive burst & gift fountain hearts
      for (let i = burstHearts.length - 1; i >= 0; i--) {
        const b = burstHearts[i];
        b.vy += b.gravity * dt;
        b.vx *= 0.992;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rotation += b.vRot * dt;
        b.alpha -= b.decay * dt;

        if (b.alpha <= 0.02 || b.y > height + 60) {
          burstHearts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rotation);
        ctx.globalAlpha = Math.max(0, Math.min(1, b.alpha));
        ctx.fillStyle = b.color;
        ctx.shadowColor = b.glow;
        ctx.shadowBlur = 14;
        drawHeartPath(ctx, b.size);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    if (prefersReducedMotion) {
      renderStaticFrame();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      motionQuery.removeEventListener('change', handleMotionChange);
      unsubscribe();
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
