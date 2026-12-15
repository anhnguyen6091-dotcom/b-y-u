import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, RotateCcw, Sparkles } from 'lucide-react';
import { giftConfig } from '../data/giftConfig';

export function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const fullText = useMemo(
    () => giftConfig.loveLetter.paragraphs.join('\n\n'),
    [],
  );

  const isDoneTyping = typedCount >= fullText.length;

  useEffect(() => {
    if (!isOpen) return;
    if (typedCount >= fullText.length) return;

    const timer = window.setTimeout(() => {
      setTypedCount((c) => Math.min(c + 1, fullText.length));
    }, 28);

    return () => window.clearTimeout(timer);
  }, [isOpen, typedCount, fullText]);

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    setTypedCount(0);
  };

  const handleReplay = () => {
    setTypedCount(0);
  };

  const handleShowAll = () => {
    setTypedCount(fullText.length);
  };

  const displayedParagraphs = fullText.slice(0, typedCount).split('\n\n');

  return (
    <section
      id="love-letter"
      className="relative z-20 mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-rose-200/80">
          <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
          <span>Love Letter</span>
          <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
        </div>
        <h2 className="font-script text-rose-gold-gradient text-4xl font-bold sm:text-5xl">
          {giftConfig.loveLetter.sectionTitle}
        </h2>
        <p className="mt-3 text-sm text-rose-100/75 sm:text-base">
          {giftConfig.loveLetter.sectionSubtitle}
        </p>
      </motion.div>

      <div className="flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Closed Wax-Sealed Envelope */
            <motion.button
              key="envelope-closed"
              type="button"
              onClick={handleOpenEnvelope}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              exit={{ opacity: 0, scale: 0.92, y: -18 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.45 }}
              className="group relative w-full max-w-md cursor-pointer rounded-3xl p-2 focus:outline-none"
              aria-label="Mở phong thư tình"
            >
              {/* Soft outer candlelight */}
              <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-r from-rose-500/25 via-pink-300/15 to-amber-200/20 blur-xl transition duration-500 group-hover:opacity-100" />

              {/* Envelope body */}
              <div className="relative overflow-hidden rounded-3xl border border-rose-200/35 bg-gradient-to-br from-[#6b102c] via-[#510b21] to-[#360615] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-10">
                {/* Envelope diagonal fold lines */}
                <svg
                  viewBox="0 0 400 240"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                >
                  <polygon
                    points="0,0 200,130 400,0"
                    fill="rgba(255,215,226,0.12)"
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2="200"
                    y2="130"
                    stroke="rgba(246,216,200,0.45)"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="400"
                    y1="0"
                    x2="200"
                    y2="130"
                    stroke="rgba(246,216,200,0.45)"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="0"
                    y1="240"
                    x2="155"
                    y2="105"
                    stroke="rgba(246,216,200,0.22)"
                    strokeWidth="1"
                  />
                  <line
                    x1="400"
                    y1="240"
                    x2="245"
                    y2="105"
                    stroke="rgba(246,216,200,0.22)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Wax Heart Seal */}
                <div className="relative z-10 flex flex-col items-center py-6">
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 via-rose-600 to-rose-800 shadow-[0_6px_24px_rgba(244,63,94,0.65)] ring-4 ring-rose-200/30"
                  >
                    <Heart className="h-7 w-7 fill-rose-100 text-rose-100" />
                  </motion.div>

                  <p className="font-script mt-6 text-2xl text-rose-100 sm:text-3xl">
                    {giftConfig.loveLetter.envelopeLabel}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-rose-200/30 bg-white/10 px-4 py-1.5 text-xs font-medium text-rose-100 transition group-hover:bg-white/20">
                    <MailOpen className="h-3.5 w-3.5" />
                    Chạm để mở thư
                  </span>
                </div>
              </div>
            </motion.button>
          ) : (
            /* Opened Letter Paper with Typewriter Effect */
            <motion.div
              key="letter-opened"
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl"
            >
              {/* Soft warm glow behind letter */}
              <div className="pointer-events-none absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-rose-300/20 via-amber-200/15 to-pink-400/20 blur-2xl" />

              {/* Letter sheet */}
              <div className="paper-texture relative overflow-hidden rounded-[1.75rem] border border-rose-200/60 px-6 py-8 text-[#4a1826] shadow-[0_28px_70px_rgba(0,0,0,0.55)] sm:px-12 sm:py-12">
                {/* Decorative corner filigree */}
                <div className="mb-6 flex items-center justify-between border-b border-rose-300/40 pb-4">
                  <span className="font-script text-2xl font-bold text-rose-800 sm:text-3xl">
                    {giftConfig.loveLetter.salutation}
                  </span>
                  <Sparkles className="h-5 w-5 text-rose-400" />
                </div>

                {/* Typewriter body */}
                <div className="font-serif-romantic min-h-[220px] space-y-5 text-lg leading-relaxed font-medium text-[#4a1826] sm:text-xl sm:leading-relaxed">
                  {displayedParagraphs.map((paragraph, idx) => {
                    const isLastVisible = idx === displayedParagraphs.length - 1;
                    return (
                      <p key={idx}>
                        {paragraph}
                        {isLastVisible && !isDoneTyping && (
                          <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-rose-500 align-middle" />
                        )}
                      </p>
                    );
                  })}
                </div>

                {/* Signature appears once typing finishes */}
                <AnimatePresence>
                  {isDoneTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="mt-8 border-t border-rose-300/40 pt-5 text-right"
                    >
                      <p className="font-script text-2xl font-bold text-rose-700 sm:text-3xl">
                        {giftConfig.loveLetter.signature}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Subtle letter controls */}
                <div className="mt-7 flex flex-wrap items-center justify-end gap-2">
                  {!isDoneTyping ? (
                    <button
                      type="button"
                      onClick={handleShowAll}
                      className="cursor-pointer rounded-full border border-rose-300/60 bg-rose-100/70 px-3.5 py-1.5 text-xs font-medium text-rose-800 transition hover:bg-rose-200/80"
                    >
                      Hiện toàn bộ thư
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-300/60 bg-rose-100/70 px-3.5 py-1.5 text-xs font-medium text-rose-800 transition hover:bg-rose-200/80"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Đọc lại hiệu ứng chữ
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
