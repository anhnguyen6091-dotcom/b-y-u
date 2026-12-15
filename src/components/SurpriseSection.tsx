import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles, X } from 'lucide-react';
import { giftConfig } from '../data/giftConfig';

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

const FIREWORK_COLORS = [
  '#fb7185',
  '#f43f5e',
  '#fbcfe8',
  '#fde68a',
  '#e8b4a0',
  '#ffffff',
];

function HeartFireworksCanvas({ enabled }: { enabled: boolean }) {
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
    let prefersReduced = motionQuery.matches;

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

    const particles: FireworkParticle[] = [];

    const spawnHeartFirework = (cx: number, cy: number, scale: number) => {
      if (prefersReduced) return;
      const points = 54;
      const baseColor =
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];

      for (let i = 0; i < points; i++) {
        const t = (Math.PI * 2 * i) / points;
        // Parametric heart curve
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(
          13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t)
        );

        const speedMultiplier = scale * (0.88 + Math.random() * 0.24);
        particles.push({
          x: cx,
          y: cy,
          vx: hx * speedMultiplier,
          vy: hy * speedMultiplier,
          alpha: 1,
          decay: 0.42 + Math.random() * 0.22,
          size: 1.8 + Math.random() * 2.2,
          color: Math.random() > 0.35 ? baseColor : '#fde68a',
        });
      }
    };

    let intervalId: number | null = null;
    let rafId = 0;
    let lastTime = performance.now();

    const startFireworks = () => {
      if (prefersReduced || intervalId !== null) return;
      spawnHeartFirework(width * 0.25, height * 0.32, 8.5);
      spawnHeartFirework(width * 0.75, height * 0.3, 8.5);
      intervalId = window.setInterval(() => {
        const cx = width * (0.15 + Math.random() * 0.7);
        const cy = height * (0.18 + Math.random() * 0.45);
        spawnHeartFirework(cx, cy, 6.5 + Math.random() * 4);
      }, 950);
    };

    const stopFireworks = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      window.cancelAnimationFrame(rafId);
      particles.length = 0;
      ctx.clearRect(0, 0, width, height);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (prefersReduced) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      ctx.fillStyle = 'rgba(8, 1, 5, 0.22)';
      ctx.fillRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.975;
        p.vy *= 0.975;
        p.vy += 28 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        stopFireworks();
      } else {
        lastTime = performance.now();
        startFireworks();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);
    if (!prefersReduced) {
      startFireworks();
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      stopFireworks();
      window.removeEventListener('resize', resize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}

export function SurpriseSection({ effectsEnabled }: { effectsEnabled: boolean }) {
  const [isSurprising, setIsSurprising] = useState(false);

  useEffect(() => {
    if (!isSurprising) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSurprising(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSurprising]);

  return (
    <section
      id="surprise"
      className="relative z-20 mx-auto max-w-4xl px-4 pb-28 pt-12 text-center sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65 }}
        className="glass-romantic mx-auto max-w-2xl rounded-[2rem] px-6 py-12 sm:px-12"
      >
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/20 text-rose-200 ring-1 ring-rose-300/30">
          <Sparkles className="h-6 w-6 text-amber-200" />
        </div>
        <h2 className="font-script text-rose-gold-gradient text-4xl font-bold sm:text-5xl">
          One More Thing...
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-rose-100/80 sm:text-base">
          Anh còn giữ riêng cho em một điều bất ngờ nho nhỏ ở cuối món quà Giáng Sinh này.
        </p>

        <motion.button
          type="button"
          onClick={() => setIsSurprising(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="glow-soft-pink mt-8 inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-rose-500 px-7 py-4 text-base font-semibold text-white ring-1 ring-rose-200/40 transition hover:brightness-110 sm:px-9 sm:text-lg"
        >
          <Heart className="h-5 w-5 fill-white" />
          <span>{giftConfig.surprise.triggerLabel}</span>
        </motion.button>
      </motion.div>

      {/* Fullscreen Romantic Surprise Mode */}
      <AnimatePresence>
        {isSurprising && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Màn hình điều bất ngờ Giáng Sinh"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#080105] px-4 text-center"
          >
            {/* Heart-shaped fireworks */}
            <HeartFireworksCanvas enabled={effectsEnabled} />

            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsSurprising(false)}
              aria-label="Đóng màn hình bất ngờ"
              className="glass-romantic absolute right-5 top-5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-rose-100 transition hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Big Glowing Beating Heart */}
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="heart-depth relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-52 w-52 rounded-full bg-rose-500/35 blur-3xl sm:h-64 sm:w-64"
                />
                <div className="animate-heartbeat relative flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-36 w-36 drop-shadow-[0_0_38px_rgba(244,63,94,0.95)] sm:h-44 sm:w-44"
                  >
                    <defs>
                      <linearGradient id="bigHeartGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fda4af" />
                        <stop offset="45%" stopColor="#f43f5e" />
                        <stop offset="100%" stopColor="#9f1239" />
                      </linearGradient>
                    </defs>
                    <path
                      fill="url(#bigHeartGrad)"
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    />
                  </svg>
                </div>
              </div>

              <motion.h3
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.65 }}
                className="font-script text-rose-gold-gradient mt-6 max-w-3xl text-4xl font-bold drop-shadow-[0_4px_24px_rgba(251,113,133,0.45)] sm:text-6xl"
              >
                {giftConfig.surprise.headline}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.65 }}
                className="font-serif-romantic mt-4 max-w-xl text-lg italic text-rose-100/90 sm:text-2xl"
              >
                {giftConfig.surprise.subline}
              </motion.p>

              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                onClick={() => setIsSurprising(false)}
                className="glass-romantic mt-9 cursor-pointer rounded-full px-6 py-2.5 text-sm font-medium text-rose-100 transition hover:bg-white/15"
              >
                {giftConfig.surprise.closeLabel}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
