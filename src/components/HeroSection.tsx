import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Gift, Heart, Sparkles } from 'lucide-react';
import { giftConfig } from '../data/giftConfig';
import { emitGiftFountain } from '../utils/particleBus';
import { GlowingChristmasTree } from './Atmosphere';

const TWINKLE_STARS = [
  { top: '12%', left: '12%', size: 16, delay: 0 },
  { top: '18%', right: '14%', size: 20, delay: 0.6 },
  { top: '34%', left: '6%', size: 13, delay: 1.1 },
  { top: '40%', right: '8%', size: 15, delay: 0.3 },
  { bottom: '22%', left: '16%', size: 18, delay: 0.8 },
  { bottom: '24%', right: '18%', size: 14, delay: 1.4 },
];

export function HeroSection() {
  const [isGiftOpened, setIsGiftOpened] = useState(false);
  const giftBoxRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenGift = () => {
    setIsGiftOpened(true);

    if (giftBoxRef.current) {
      const rect = giftBoxRef.current.getBoundingClientRect();
      emitGiftFountain(rect.left + rect.width / 2, rect.top + rect.height / 2, 210);
    } else {
      emitGiftFountain(window.innerWidth / 2, window.innerHeight / 2, 210);
    }
  };

  return (
    <section className="relative z-20 flex min-h-screen flex-col items-center justify-center px-4 pb-16 pt-20 text-center sm:px-6">
      {/* Decorative twinkling stars around Hero */}
      {TWINKLE_STARS.map((star, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          style={{
            top: star.top,
            left: star.left,
            right: star.right,
            bottom: star.bottom,
          }}
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1.2, 0.85] }}
          transition={{ duration: 2.6 + i * 0.3, repeat: Infinity, delay: star.delay }}
          className="pointer-events-none absolute text-amber-200/80"
        >
          <Sparkles style={{ width: star.size, height: star.size }} />
        </motion.div>
      ))}

      {/* Decorative Christmas Trees flanking on larger screens */}
      <div className="pointer-events-none absolute bottom-8 left-4 hidden w-36 opacity-80 lg:block xl:left-12 xl:w-44">
        <GlowingChristmasTree />
      </div>
      <div className="pointer-events-none absolute bottom-8 right-4 hidden w-36 opacity-80 lg:block xl:right-12 xl:w-44">
        <GlowingChristmasTree />
      </div>

      {/* Hero Badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-romantic mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-rose-100 sm:text-sm"
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-200" />
        <span>{giftConfig.hero.badge}</span>
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.1 }}
        className="font-script text-rose-gold-gradient max-w-4xl text-5xl leading-tight font-bold drop-shadow-[0_6px_26px_rgba(244,63,94,0.38)] sm:text-6xl md:text-7xl"
      >
        {giftConfig.hero.title}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.2 }}
        className="font-serif-romantic mt-4 max-w-2xl text-xl italic text-rose-100/90 sm:text-2xl md:text-[26px]"
      >
        “{giftConfig.hero.subtitle}”
      </motion.p>

      {/* Interactive Gift Box Centerpiece */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative mt-10 flex flex-col items-center"
      >
        {/* Radial Light Aura when opened */}
        <AnimatePresence>
          {isGiftOpened && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1.35 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 h-56 w-56 rounded-full bg-radial from-amber-200/45 via-rose-400/25 to-transparent blur-2xl"
            />
          )}
        </AnimatePresence>

        <motion.button
          ref={giftBoxRef}
          type="button"
          onClick={handleOpenGift}
          aria-label="Mở hộp quà Giáng Sinh"
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.96 }}
          animate={
            isGiftOpened
              ? { y: 0 }
              : { y: [0, -8, 0] }
          }
          transition={
            isGiftOpened
              ? { duration: 0.3 }
              : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }
          className="group relative cursor-pointer focus:outline-none"
        >
          {/* Glowing Heart floating out when opened */}
          <AnimatePresence>
            {isGiftOpened && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.4 }}
                animate={{ opacity: 1, y: -38, scale: 1 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-600 shadow-[0_0_32px_rgba(251,113,133,0.9)]">
                  <Heart className="h-8 w-8 fill-white text-white" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Gift Box SVG */}
          <svg
            width="176"
            height="176"
            viewBox="0 0 180 180"
            className="drop-shadow-[0_18px_36px_rgba(0,0,0,0.5)]"
          >
            <defs>
              <linearGradient id="boxBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
              <linearGradient id="boxLid" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#9f1239" />
              </linearGradient>
              <linearGradient id="ribbonGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff1e6" />
                <stop offset="45%" stopColor="#f3d5c0" />
                <stop offset="100%" stopColor="#d49b83" />
              </linearGradient>
            </defs>

            {/* Box shadow on ground */}
            <ellipse cx="90" cy="160" rx="58" ry="10" fill="rgba(0,0,0,0.4)" />

            {/* Box base */}
            <rect x="36" y="76" width="108" height="80" rx="12" fill="url(#boxBody)" />
            {/* Vertical ribbon */}
            <rect x="80" y="76" width="20" height="80" fill="url(#ribbonGold)" />
            {/* Horizontal accent */}
            <rect x="36" y="108" width="108" height="12" fill="rgba(255,241,230,0.22)" />

            {/* Animated Lid + Bow */}
            <motion.g
              animate={
                isGiftOpened
                  ? { y: -30, rotate: -14, x: -10 }
                  : { y: 0, rotate: 0, x: 0 }
              }
              transition={{ type: 'spring', stiffness: 180, damping: 14 }}
              style={{ originX: '90px', originY: '72px' }}
            >
              {/* Lid */}
              <rect x="28" y="54" width="124" height="26" rx="8" fill="url(#boxLid)" />
              <rect x="78" y="54" width="24" height="26" fill="url(#ribbonGold)" />

              {/* Bow */}
              <path
                d="M90 54 C70 28, 42 36, 56 54 Z"
                fill="url(#ribbonGold)"
              />
              <path
                d="M90 54 C110 28, 138 36, 124 54 Z"
                fill="url(#ribbonGold)"
              />
              <circle cx="90" cy="52" r="8" fill="#fff1e6" />
            </motion.g>
          </svg>
        </motion.button>

        {/* Action Button */}
        <motion.button
          type="button"
          onClick={handleOpenGift}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="glow-soft-pink mt-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-rose-500 px-7 py-3.5 text-base font-semibold text-white ring-1 ring-rose-200/40 transition hover:brightness-110 sm:text-lg"
        >
          <Gift className="h-5 w-5" />
          <span>{isGiftOpened ? 'Thả thêm trái tim ❤️' : giftConfig.hero.ctaLabel}</span>
        </motion.button>

        {/* Opened Reveal Message */}
        <AnimatePresence>
          {isGiftOpened && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-romantic mt-7 max-w-lg rounded-3xl px-6 py-5"
            >
              <p className="font-script text-2xl text-rose-100 sm:text-3xl">
                {giftConfig.hero.openedMessage}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-rose-100/80 sm:text-base">
                {giftConfig.hero.openedSubMessage}
              </p>
              <a
                href="#love-letter"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-rose-200 transition hover:text-white"
              >
                <span>Mở thư tình</span>
                <ChevronDown className="h-4 w-4 animate-bounce" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile compact tree accent */}
      <div className="pointer-events-none mt-8 w-28 opacity-85 lg:hidden">
        <GlowingChristmasTree />
      </div>
    </section>
  );
}
