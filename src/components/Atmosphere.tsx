import { useEffect, useRef, type CSSProperties } from 'react';
import { motion } from 'framer-motion';

const BULB_COLORS = [
  { color: '#fb7185', glow: 'rgba(251, 113, 133, 0.85)' },
  { color: '#fde68a', glow: 'rgba(253, 230, 138, 0.85)' },
  { color: '#fbcfe8', glow: 'rgba(251, 207, 232, 0.85)' },
  { color: '#e8b4a0', glow: 'rgba(232, 180, 160, 0.85)' },
  { color: '#f43f5e', glow: 'rgba(244, 63, 94, 0.85)' },
];

export function ChristmasStringLights({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  const bulbs = Array.from({ length: 24 }, (_, idx) => ({
    id: idx,
    ...BULB_COLORS[idx % BULB_COLORS.length],
    duration: `${1.8 + (idx % 4) * 0.45}s`,
    delay: `${(idx % 5) * 0.3}s`,
    drop: idx % 2 === 0 ? 12 : 17,
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-10 overflow-hidden"
    >
      {/* Delicate wire */}
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="h-6 w-full opacity-55"
      >
        <path
          d="M0,4 Q75,26 150,8 T300,8 T450,8 T600,8 T750,8 T900,8 T1050,8 T1200,8"
          fill="none"
          stroke="rgba(232, 180, 160, 0.55)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Bulbs */}
      <div className="absolute inset-x-0 top-0 flex justify-between px-2 sm:px-6">
        {bulbs.map((bulb) => {
          const style: CSSProperties = {
            marginTop: `${bulb.drop}px`,
            backgroundColor: bulb.color,
            boxShadow: `0 0 12px ${bulb.glow}, 0 0 22px ${bulb.glow}`,
            ['--twinkle-duration' as string]: bulb.duration,
            ['--twinkle-delay' as string]: bulb.delay,
          };
          return (
            <div key={bulb.id} className="relative flex flex-col items-center">
              <span className="h-1.5 w-1 rounded-t-sm bg-rose-200/40" />
              <span
                style={style}
                className="animate-twinkle h-2.5 w-2 rounded-full sm:h-3 sm:w-2.5"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BokehBackground({ enabled }: { enabled: boolean }) {
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const glow = cursorGlowRef.current;
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!enabled || !glow || !pointerQuery.matches || motionQuery.matches) return;

    let frame = 0;
    const handlePointerMove = (event: PointerEvent) => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        glow.style.setProperty('--pointer-x', `${event.clientX}px`);
        glow.style.setProperty('--pointer-y', `${event.clientY}px`);
        frame = 0;
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {enabled && (
        <>
          <div className="aurora-wash absolute -inset-[18%]" />
          <div
            style={{ ['--drift-duration' as string]: '14s' }}
            className="animate-ambient-drift absolute -left-24 top-16 h-72 w-72 rounded-full bg-rose-500/15 blur-3xl sm:h-96 sm:w-96"
          />
          <div
            style={{ ['--drift-duration' as string]: '17s' }}
            className="animate-ambient-drift absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-pink-300/12 blur-3xl sm:h-[28rem] sm:w-[28rem]"
          />
          <div
            style={{ ['--drift-duration' as string]: '15s' }}
            className="animate-ambient-drift absolute bottom-12 left-1/4 h-72 w-72 rounded-full bg-amber-200/10 blur-3xl sm:h-96 sm:w-96"
          />
          <div
            style={{ ['--drift-duration' as string]: '19s' }}
            className="animate-ambient-drift absolute -bottom-20 right-1/5 h-80 w-80 rounded-full bg-red-600/18 blur-3xl"
          />
          <div className="shooting-stars">
            <span className="shooting-star shooting-star-one" />
            <span className="shooting-star shooting-star-two" />
            <span className="shooting-star shooting-star-three" />
          </div>
          <div ref={cursorGlowRef} className="cursor-glow fixed inset-0 z-[1]" />
          <div className="procedural-grain fixed inset-0 z-[2]" />
        </>
      )}
    </div>
  );
}

export function SantaReindeerFlight({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-14 z-10 overflow-hidden sm:top-16"
    >
      <motion.div
        initial={{ x: '-18vw', y: 12, opacity: 0 }}
        animate={{
          x: ['-18vw', '28vw', '68vw', '114vw'],
          y: [16, -6, 10, -14],
          opacity: [0, 0.9, 0.9, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          repeatDelay: 8,
          ease: 'linear',
        }}
        className="inline-flex items-center gap-1.5 will-change-transform"
      >
        {/* Stardust trail */}
        <span className="h-1 w-10 rounded-full bg-gradient-to-r from-transparent via-amber-200/60 to-rose-200/90 blur-[1px]" />
        {/* Stylized Santa & Reindeer SVG */}
        <svg
          width="116"
          height="42"
          viewBox="0 0 140 50"
          fill="none"
          className="drop-shadow-[0_0_10px_rgba(246,216,200,0.55)]"
        >
          {/* Sleigh */}
          <path
            d="M14 34 C20 34, 24 27, 29 27 L46 27 C49 27, 51 31, 49 34 L18 34 Z"
            fill="#e8b4a0"
          />
          <path
            d="M11 37 C22 39, 44 39, 53 35"
            stroke="#fde68a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Santa silhouette */}
          <circle cx="35" cy="20" r="4.5" fill="#fff1f2" />
          <path d="M29 27 C30 22, 40 22, 41 27 Z" fill="#e11d48" />
          <path d="M32 16 L36 11 L39 17 Z" fill="#e11d48" />
          <circle cx="36" cy="11" r="1.6" fill="#ffffff" />
          {/* Reins */}
          <path
            d="M49 29 Q72 25 94 25"
            stroke="rgba(253, 230, 138, 0.7)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          {/* Reindeer */}
          <ellipse cx="100" cy="27" rx="10" ry="5.5" fill="#d49b83" />
          <path
            d="M107 24 L112 16 L116 17 L112 26 Z"
            fill="#d49b83"
          />
          {/* Antlers */}
          <path
            d="M112 16 L110 10 M112 13 L115 11 M114 16 L117 10"
            stroke="#fde68a"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Rudolph glowing nose */}
          <circle cx="117" cy="17.5" r="2" fill="#fb7185" />
          {/* Legs */}
          <path
            d="M93 31 L88 39 M97 32 L96 40 M104 31 L108 39 M107 30 L113 36"
            stroke="#d49b83"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}

const TREE_LEDS = [
  { cx: 100, cy: 58, color: '#fde68a', delay: '0s' },
  { cx: 84, cy: 84, color: '#fb7185', delay: '0.4s' },
  { cx: 114, cy: 88, color: '#fbcfe8', delay: '0.8s' },
  { cx: 72, cy: 118, color: '#e8b4a0', delay: '0.2s' },
  { cx: 102, cy: 122, color: '#fde68a', delay: '1.1s' },
  { cx: 128, cy: 120, color: '#f43f5e', delay: '0.6s' },
  { cx: 60, cy: 154, color: '#fbcfe8', delay: '0.9s' },
  { cx: 90, cy: 158, color: '#fb7185', delay: '0.3s' },
  { cx: 118, cy: 152, color: '#fde68a', delay: '1.3s' },
  { cx: 142, cy: 158, color: '#e8b4a0', delay: '0.5s' },
  { cx: 52, cy: 186, color: '#fde68a', delay: '0.7s' },
  { cx: 82, cy: 190, color: '#fbcfe8', delay: '1.2s' },
  { cx: 112, cy: 188, color: '#f43f5e', delay: '0.1s' },
  { cx: 146, cy: 188, color: '#fb7185', delay: '1.0s' },
];

export function GlowingChristmasTree({ className = '' }: { className?: string }) {
  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      {/* Warm aura behind tree */}
      <div className="absolute inset-4 rounded-full bg-rose-400/15 blur-2xl" />
      <svg
        viewBox="0 0 200 240"
        className="relative h-full w-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <linearGradient id="treeTierGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b5e4a" />
            <stop offset="100%" stopColor="#0b2e24" />
          </linearGradient>
          <linearGradient id="starGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff7cc" />
            <stop offset="100%" stopColor="#e8b4a0" />
          </linearGradient>
        </defs>

        {/* Star topper */}
        <path
          d="M100 10 L105 24 L120 24 L108 32 L112 46 L100 37 L88 46 L92 32 L80 24 L95 24 Z"
          fill="url(#starGrad)"
          className="animate-twinkle"
          style={{
            transformOrigin: '100px 28px',
            filter: 'drop-shadow(0 0 10px rgba(253, 230, 138, 0.9))',
          }}
        />

        {/* Tree tiers */}
        <polygon points="100,36 58,92 142,92" fill="url(#treeTierGrad)" />
        <polygon points="100,66 44,132 156,132" fill="url(#treeTierGrad)" />
        <polygon points="100,98 30,172 170,172" fill="url(#treeTierGrad)" />
        <polygon points="100,130 20,204 180,204" fill="url(#treeTierGrad)" />

        {/* Rose gold garlands */}
        <path
          d="M72 80 Q100 94 128 80"
          fill="none"
          stroke="rgba(232, 180, 160, 0.7)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M54 118 Q100 136 146 118"
          fill="none"
          stroke="rgba(251, 207, 232, 0.65)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M38 158 Q100 180 162 158"
          fill="none"
          stroke="rgba(232, 180, 160, 0.7)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Trunk */}
        <rect x="88" y="202" width="24" height="24" rx="4" fill="#5c2d1e" />

        {/* Blinking LED lights */}
        {TREE_LEDS.map((led, idx) => (
          <circle
            key={idx}
            cx={led.cx}
            cy={led.cy}
            r="3.8"
            fill={led.color}
            className="animate-twinkle"
            style={{
              ['--twinkle-duration' as string]: `${1.5 + (idx % 3) * 0.5}s`,
              ['--twinkle-delay' as string]: led.delay,
              transformOrigin: `${led.cx}px ${led.cy}px`,
              filter: `drop-shadow(0 0 7px ${led.color})`,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
